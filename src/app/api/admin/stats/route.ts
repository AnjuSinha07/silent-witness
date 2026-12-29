import { createAuthServerClient } from "@/lib/supabase/auth-server";
import { createServerClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const authSupabase = await createAuthServerClient();

    const {
      data: { user },
    } = await authSupabase.auth.getUser();

    if (!user) {
      return Response.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const supabase = createServerClient();

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id, role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .single();

    if (adminError || !admin) {
      return Response.json(
        {
          success: false,
          message: "Forbidden",
        },
        { status: 403 }
      );
    }

    const { data: reports, error: reportsError } = await supabase
      .from("reports")
      .select("category, area_id, time_bucket");

    if (reportsError) {
      console.error("Reports statistics error:", reportsError);

      return Response.json(
        {
          success: false,
          message: "Failed to load report statistics",
        },
        { status: 500 }
      );
    }

    const { count: publishedConcerns, error: concernsError } =
      await supabase
        .from("community_concerns")
        .select("*", { count: "exact", head: true });

    if (concernsError) {
      console.error("Concern statistics error:", concernsError);

      return Response.json(
        {
          success: false,
          message: "Failed to load concern statistics",
        },
        { status: 500 }
      );
    }

    const categoryCounts: Record<string, number> = {};
    const areaCounts: Record<string, number> = {};
    const timeCounts: Record<string, number> = {};

    for (const report of reports ?? []) {
      categoryCounts[report.category] =
        (categoryCounts[report.category] ?? 0) + 1;

      areaCounts[report.area_id] =
        (areaCounts[report.area_id] ?? 0) + 1;

      timeCounts[report.time_bucket] =
        (timeCounts[report.time_bucket] ?? 0) + 1;
    }

    const categoryBreakdown = Object.entries(categoryCounts).map(
      ([category, count]) => ({
        category,
        count,
      })
    );

    const areaBreakdown = Object.entries(areaCounts).map(
      ([areaId, count]) => ({
        areaId,
        count,
      })
    );

    const timeTrends = Object.entries(timeCounts).map(
      ([timeBucket, count]) => ({
        timeBucket,
        count,
      })
    );

    return Response.json({
      success: true,
      stats: {
        totalReports: reports?.length ?? 0,
        publishedConcerns: publishedConcerns ?? 0,
        categoryBreakdown,
        areaBreakdown,
        timeTrends,
      },
    });
  } catch (error) {
  console.error("Admin stats API error:", error);

  return Response.json(
    {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unknown admin statistics error",
    },
    { status: 500 }
  );
}
}
