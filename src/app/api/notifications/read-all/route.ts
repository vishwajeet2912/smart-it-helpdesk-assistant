import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import NotificationModel from "@/models/Notification";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // In a real app, you'd get user ID from authentication
    // For now, we'll mark all notifications as read
    const result = await NotificationModel.updateMany(
      { isRead: false },
      { isRead: true }
    );

    return NextResponse.json({
      updated: result.modifiedCount,
      success: true,
    });
  } catch (error) {
    console.error("Error marking notifications as read:", error);
    return NextResponse.json(
      { error: "Failed to update notifications" },
      { status: 500 }
    );
  }
}
