import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import Experience from "@/models/experienceModel";

connect();

// GET: Fetch all experiences (newest first)
export async function GET() {
  try {
    const experiences = await Experience.find()
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      experiences,
    });
  } catch (error: any) {
    console.error("GET /api/experience error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch experiences." },
      { status: 500 }
    );
  }
}

// POST: Add a new experience
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const role = body?.role?.trim();
    const company = body?.company?.trim();
    const period = body?.period?.trim();
    const description = body?.description?.trim();

    if (!role || !company || !period || !description) {
      return NextResponse.json(
        { error: "Role, company, period, and description are required." },
        { status: 400 }
      );
    }

    // Accept skills as either an array or a comma-separated string
    let skills: string[] = [];
    if (Array.isArray(body?.skills)) {
      skills = body.skills
        .map((s: unknown) => String(s).trim())
        .filter(Boolean);
    } else if (typeof body?.skills === "string") {
      skills = body.skills
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean);
    }

    const newExperience = new Experience({
      role,
      company,
      type: body?.type?.trim() || "Internship",
      period,
      duration: body?.duration?.trim() || "",
      location: body?.location?.trim() || "",
      mode: body?.mode?.trim() || "Remote",
      description,
      skills,
      attachmentLabel: body?.attachmentLabel?.trim() || "",
      attachmentUrl: body?.attachmentUrl?.trim() || "",
    });

    const savedExperience = await newExperience.save();

    return NextResponse.json(
      {
        success: true,
        message: "Experience added successfully!",
        experience: savedExperience,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/experience error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to add experience." },
      { status: 500 }
    );
  }
}

// DELETE: Remove an experience by ?id=...
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Experience ID is required." },
        { status: 400 }
      );
    }

    const deleted = await Experience.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Experience not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Experience deleted successfully!",
    });
  } catch (error: any) {
    console.error("DELETE /api/experience error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete experience." },
      { status: 500 }
    );
  }
}