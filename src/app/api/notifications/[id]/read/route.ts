import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import NotificationModel from "@/models/Notification";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const notification = await NotificationModel.findByIdAndUpdate(
      params.id,
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return NextResponse.json(
        { error: "Notification not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      notification,
      success: true,
    });
  } catch (error) {
    console.error("Error marking notification as read:", error);
    return NextResponse.json(
      { error: "Failed to update notification" },
      { status: 500 }
    );
  }
}
