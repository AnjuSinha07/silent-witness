
import { createServerClient } from "@/lib/supabase/admin";
import { getReporterToken } from "@/lib/anonymous-token";
import { reportSchema } from "@/lib/validation/report";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = reportSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          success: false,
          message: "Invalid report data",
        },
        { status: 400 }
      );
    }

    const reporterToken = await getReporterToken();

    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0].trim() || "unknown";

    const reporterLimit = checkRateLimit(`reporter:${reporterToken}`);
    const ipLimit = checkRateLimit(`ip:${clientIp}`);

    if (!reporterLimit.allowed || !ipLimit.allowed) {
      const retryAfter = Math.max(
        reporterLimit.retryAfter,
        ipLimit.retryAfter
      );

      return Response.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
          },
        }
      );
    }

    const supabase = createServerClient();

    const { data, error } = await supabase
      .from("reports")
      .insert({
        category: result.data.category,
        area_id: result.data.areaId,
        time_bucket: result.data.timeBucket,
        note: result.data.note ?? null,
      })
      .select("id, created_at")
      .single();

    if (error || !data) {
      return Response.json(
        {
          success: false,
          message: "Failed to submit report",
        },
        { status: 500 }
      );
    }

    const periodStart = new Date(data.created_at);
    periodStart.setUTCDate(1);

    const periodStartValue = periodStart.toISOString().slice(0, 10);

    const nextPeriodStart = new Date(
      Date.UTC(
        periodStart.getUTCFullYear(),
        periodStart.getUTCMonth() + 1,
        1
      )
    );

    const nextPeriodStartValue = nextPeriodStart
      .toISOString()
      .slice(0, 10);

    const { count, error: countError } = await supabase
      .from("reports")
      .select("*", { count: "exact", head: true })
      .eq("area_id", result.data.areaId)
      .eq("category", result.data.category)
      .eq("time_bucket", result.data.timeBucket)
      .gte("created_at", `${periodStartValue}T00:00:00.000Z`)
      .lt("created_at", `${nextPeriodStartValue}T00:00:00.000Z`);

    if (countError) {
      return Response.json(
        {
          success: false,
          message: "Failed to count reports",
        },
        { status: 500 }
      );
    }

    if (count !== null && count >= 5) {
      const { error: concernError } = await supabase
        .from("community_concerns")
        .upsert(
          {
            area_id: result.data.areaId,
            category: result.data.category,
            time_bucket: result.data.timeBucket,
            period_start: periodStartValue,
            report_count: count,
          },
          {
            onConflict: "area_id,category,time_bucket,period_start",
          }
        );

      if (concernError) {
        console.error("Concern upsert error:", concernError);

        return Response.json(
          {
            success: false,
            message: concernError.message,
          },
          { status: 500 }
        );
      }
    }

    return Response.json(
      {
        success: true,
        message: "Report submitted successfully",
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      {
        success: false,
        message: "Invalid request",
      },
      { status: 400 }
    );
  }
}

