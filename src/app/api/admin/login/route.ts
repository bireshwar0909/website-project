import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    const envUsername = process.env.ADMINPAGE_USERNAME;
    const envPassword = process.env.ADMINPAGE_PASSWORD;

    if (!envUsername || !envPassword) {
      return NextResponse.json(
        { error: "Admin credentials are not configured in .env." },
        { status: 500 }
      );
    }

    if (username === envUsername && password === envPassword) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: "Invalid username or password." },
      { status: 401 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Authentication failed." },
      { status: 500 }
    );
  }
}