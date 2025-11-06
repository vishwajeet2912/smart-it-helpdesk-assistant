import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Ticket from "@/models/Ticket";

// GET /api/tickets - Get all tickets for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const userEmail = searchParams.get("userEmail");

    if (!userId || !userEmail) {
      return NextResponse.json(
        { error: "User ID and email are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const tickets = await Ticket.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ tickets });
  } catch (error) {
    console.error("Error fetching tickets:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/tickets - Create a new ticket
export async function POST(request: NextRequest) {
  console.log("🎫 POST /api/tickets - Starting ticket creation");

  try {
    console.log("📝 Parsing request body...");
    const body = await request.json();
    const { userId, userEmail, description, urgency, category } = body;

    console.log("📋 Request data:", {
      userId,
      userEmail,
      urgency,
      category,
      descriptionLength: description?.length,
    });

    // Validation
    if (!userId || !userEmail || !description || !urgency) {
      console.log("❌ Validation failed: Missing required fields");
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (description.length < 10) {
      console.log("❌ Validation failed: Description too short");
      return NextResponse.json(
        { error: "Description must be at least 10 characters" },
        { status: 400 }
      );
    }

    if (!["low", "medium", "high"].includes(urgency)) {
      console.log("❌ Validation failed: Invalid urgency level");
      return NextResponse.json(
        { error: "Invalid urgency level" },
        { status: 400 }
      );
    }

    console.log("✅ Validation passed, connecting to MongoDB...");
    console.log("🔗 MongoDB URI exists:", !!process.env.MONGODB_URI);

    await connectDB();
    console.log("✅ MongoDB connection successful");

    console.log("🎫 Creating ticket object...");

    // Calculate priority based on urgency and category
    const getPriority = (urgency: string, category: string) => {
      const urgencyMap = { low: 1, medium: 3, high: 5 };
      const categoryBoost =
        category === "Network" || category === "Hardware" ? 1 : 0;
      return Math.min(
        5,
        urgencyMap[urgency as keyof typeof urgencyMap] + categoryBoost
      );
    };

    // Calculate estimated resolution time
    const getEstimatedResolution = (priority: number) => {
      const hours =
        priority === 5
          ? 4
          : priority === 4
          ? 8
          : priority === 3
          ? 24
          : priority === 2
          ? 48
          : 72;
      const estimatedDate = new Date();
      estimatedDate.setHours(estimatedDate.getHours() + hours);
      return estimatedDate;
    };

    // Generate ticket number manually as fallback
    const ticketCount = await Ticket.countDocuments();
    const ticketNumber = `TICK-${(ticketCount + 1)
      .toString()
      .padStart(6, "0")}`;
    console.log("🔢 Generated ticket number:", ticketNumber);

    const priority = getPriority(urgency, category || "Other");
    const estimatedResolution = getEstimatedResolution(priority);

    const ticket = new Ticket({
      userId,
      userEmail,
      description,
      urgency,
      category: category || "Other",
      status: "Open",
      priority,
      estimatedResolution,
      ticketNumber, // Add the ticket number manually
      comments: [], // Initialize empty comments array
    });

    console.log("💾 Saving ticket to database...");
    const savedTicket = await ticket.save();
    console.log("✅ Ticket saved successfully:", savedTicket.ticketNumber);

    return NextResponse.json(
      {
        message: "Ticket created successfully",
        ticket: savedTicket,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("❌ Error creating ticket:", error);
    console.error(
      "❌ Error stack:",
      error instanceof Error ? error.stack : "No stack trace"
    );

    // Provide more specific error messages
    if (error instanceof Error) {
      console.log("🔍 Error message:", error.message);

      if (error.message.includes("MongoDB connection failed")) {
        return NextResponse.json(
          {
            error:
              "Database connection failed. Please check if MongoDB is running.",
          },
          { status: 503 }
        );
      }
      if (error.message.includes("E11000")) {
        return NextResponse.json(
          { error: "Duplicate ticket number. Please try again." },
          { status: 409 }
        );
      }

      // Return the actual error message for debugging
      return NextResponse.json(
        { error: `Server error: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
