import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import NotificationModel from "@/models/Notification";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // In a real app, you'd get user ID from authentication
    // For now, we'll return empty array as notifications need user context
    const notifications = await NotificationModel.find({})
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({
      notifications,
      success: true,
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return NextResponse.json(
      { error: "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { type, title, message, ticketId, ticketNumber, userId } = body;

    const notification = new NotificationModel({
      type,
      title,
      message,
      ticketId,
      ticketNumber,
      userId,
      isRead: false,
    });

    await notification.save();

    return NextResponse.json({
      notification,
      success: true,
    });
  } catch (error) {
    console.error("Error creating notification:", error);
    return NextResponse.json(
      { error: "Failed to create notification" },
      { status: 500 }
    );
  }
}
