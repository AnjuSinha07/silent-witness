import crypto from "crypto";
import { cookies } from "next/headers";
import { createServerClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return Response.json(
        {
          success: false,
          message: "Concern ID is required",
        },
        { status: 400 }
      );
    }

    const cookieStore = await cookies();

    let voterToken = cookieStore.get("voter_token")?.value;

    if (!voterToken) {
      voterToken = generateToken();

      cookieStore.set("voter_token", voterToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 365,
        path: "/",
      });
    }

    const voterTokenHash = hashToken(voterToken);

    const rateLimit = checkRateLimit(`upvote:${voterTokenHash}`);

    if (!rateLimit.allowed) {
      return Response.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfter),
          },
        }
      );
    }

    const supabase = createServerClient();

    const { data: concern, error: concernError } = await supabase
      .from("community_concerns")
      .select("id")
      .eq("id", id)
      .gte("report_count", 5)
      .single();

    if (concernError || !concern) {
      return Response.json(
        {
          success: false,
          message: "Concern not found",
        },
        { status: 404 }
      );
    }

    const { error: upvoteError } = await supabase
      .from("upvotes")
      .insert({
        concern_id: id,
        voter_token_hash: voterTokenHash,
      });

    if (upvoteError) {
      if (upvoteError.code === "23505") {
        return Response.json(
          {
            success: false,
            message: "You have already supported this concern",
          },
          { status: 400 }
        );
      }

      console.error("Upvote insert error:", upvoteError);

      return Response.json(
        {
          success: false,
          message: "Failed to record support",
        },
        { status: 500 }
      );
    }

    const { count, error: countError } = await supabase
      .from("upvotes")
      .select("*", { count: "exact", head: true })
      .eq("concern_id", id);

    if (countError) {
      console.error("Upvote count error:", countError);

      return Response.json(
        {
          success: false,
          message: "Support recorded but count update failed",
        },
        { status: 500 }
      );
    }

    const { data: updatedConcern, error: updateError } = await supabase
      .from("community_concerns")
      .update({
        upvote_count: count ?? 0,
      })
      .eq("id", id)
      .select("upvote_count")
      .single();

    if (updateError || !updatedConcern) {
      console.error("Upvote count update error:", updateError);

      return Response.json(
        {
          success: false,
          message: "Support recorded but count update failed",
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      message: "Support recorded",
      upvoteCount: updatedConcern.upvote_count,
    });
  } catch (error) {
    console.error("Upvote API error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to record support",
      },
      { status: 500 }
    );
  }
}

