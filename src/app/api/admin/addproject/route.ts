import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import Project from "@/models/projectModel";

connect();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const title = body?.title?.trim();
    const description = body?.description?.trim();

    if (!title || !description) {
      return NextResponse.json(
        { error: "Project title and description are required." },
        { status: 400 }
      );
    }

    // Accept techStack as either an array or a comma-separated string
    let techStack: string[] = [];
    if (Array.isArray(body?.techStack)) {
      techStack = body.techStack
        .map((t: unknown) => String(t).trim())
        .filter(Boolean);
    } else if (typeof body?.techStack === "string") {
      techStack = body.techStack
        .split(",")
        .map((t: string) => t.trim())
        .filter(Boolean);
    }

    const githubUrl = body?.githubUrl?.trim() || "";
    const liveUrl = body?.liveUrl?.trim() || "";
    const status =
      body?.status === "In Progress" ? "In Progress" : "Completed";

    const newProject = new Project({
      title,
      description,
      techStack,
      githubUrl,
      liveUrl,
      status,
    });

    const savedProject = await newProject.save();

    return NextResponse.json(
      {
        success: true,
        message: "Project added successfully!",
        project: savedProject,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/admin/addproject error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to add project." },
      { status: 500 }
    );
  }
}