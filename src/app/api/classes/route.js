import { NextResponse } from "next/server";
import connectToDB from "@/lib/mongodb";
import ClassModel from "@/models/Class";

// GET all classes
export async function GET() {
  try {
    await connectToDB();

    const classes = await ClassModel.find({});
    return NextResponse.json(classes, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to fetch classes" },
      { status: 500 }
    );
  }
}

// POST a new class
export async function POST(request) {
  try {
    await connectToDB();

    const body = await request.json();

    const newClass = new ClassModel({
      title: body.title,
      subject: body.subject,
      tutor: body.tutorName,
      price: body.price,
      description: body.description,
    });

    await newClass.save();

    return NextResponse.json(newClass, { status: 201 });
  } catch (err) {
    console.error("Error creating class:", err);
    return NextResponse.json(
      { error: "Failed to create class" },
      { status: 500 }
    );
  }
}
