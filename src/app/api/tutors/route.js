import { NextResponse } from "next/server";
import connectToDB from "@/lib/mongodb";
import Tutor from "@/models/Tutor";

export async function GET() {
  try {
    await connectToDB();
    const tutors = await Tutor.find({});
    return NextResponse.json(tutors, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to fetch tutors" },
      { status: 500 }
    );
  }
}
