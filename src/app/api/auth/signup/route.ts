import { NextRequest, NextResponse } from "next/server";
import { createAdminSupabase } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { email, password, metadata } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Create user with auto-confirmed email
    const supabaseAdmin = createAdminSupabase();
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-verify email to bypass SMTP errors/limits
      user_metadata: {
        ...metadata,
        user_type: metadata.role || "vendor", // Fallback to vendor if no role provided
        role: metadata.role || "vendor",
      },
    });

    if (error) {
      console.error("Supabase Admin CreateUser Error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      user: data.user,
      message: "Account created and verified successfully",
    });
  } catch (error: unknown) {
    console.error("Signup API Route Error:", error);
    return NextResponse.json(
      { error: "Internal server error during signup" },
      { status: 500 }
    );
  }
}
