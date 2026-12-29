import { createServerClient } from "@/lib/supabase/admin";

const validCategories = [
  "poor_lighting",
  "harassment",
  "theft_snatching",
  "unsafe_public_space",
  "other",
] as const;

const validTimeBuckets = [
  "morning",
  "afternoon",
  "evening",
  "night",
] as const;

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);

    const category = url.searchParams.get("category");
    const timeBucket = url.searchParams.get("timeBucket");

    if (
      category &&
      !validCategories.includes(
        category as (typeof validCategories)[number]
      )
    ) {
      return Response.json(
        {
          success: false,
          message: "Invalid category",
        },
        { status: 400 }
      );
    }

    if (
      timeBucket &&
      !validTimeBuckets.includes(
        timeBucket as (typeof validTimeBuckets)[number]
      )
    ) {
      return Response.json(
        {
          success: false,
          message: "Invalid time bucket",
        },
        { status: 400 }
      );
    }

    const supabase = createServerClient();

    let query = supabase
      .from("community_concerns")
      .select(
        "id, area_id, category, report_count, time_bucket, upvote_count"
      )
      .gte("report_count", 5)
      .order("report_count", { ascending: false });

    if (category) {
      query = query.eq("category", category);
    }

    if (timeBucket) {
      query = query.eq("time_bucket", timeBucket);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Heatmap query error:", error);

      return Response.json(
        {
          success: false,
          message: "Failed to load heatmap data",
        },
        { status: 500 }
      );
    }

    const concerns = data.map((concern) => ({
      id: concern.id,
      areaId: concern.area_id,
      category: concern.category,
      reportCount: concern.report_count,
      timeBucket: concern.time_bucket,
      upvoteCount: concern.upvote_count,
    }));

    return Response.json({
      success: true,
      concerns,
    });
  } catch (error) {
    console.error("Heatmap API error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to load heatmap data",
      },
      { status: 500 }
    );
  }
}
