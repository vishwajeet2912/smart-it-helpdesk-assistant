import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

// GET /api/health - Test MongoDB connection
export async function GET(request: NextRequest) {
  try {
    console.log("🏥 Health check starting...");
    console.log("🔗 MongoDB URI exists:", !!process.env.MONGODB_URI);
    console.log("🔗 MongoDB URI value:", process.env.MONGODB_URI);

    await connectDB();
    console.log("✅ MongoDB connection successful in health check");

    return NextResponse.json({
      status: "ok",
      mongodb: "connected",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    });
  } catch (error) {
    console.error("❌ Health check failed:", error);
    return NextResponse.json(
      {
        status: "error",
        mongodb: "disconnected",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
