import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Ticket from "@/models/Ticket";

// GET /api/dashboard - Get dashboard analytics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    await connectDB();

    // Get all user tickets
    const allTickets = await Ticket.find({ userId }).lean();

    // Calculate analytics
    const totalTickets = allTickets.length;
    const openTickets = allTickets.filter((t) => t.status === "Open").length;
    const inProgressTickets = allTickets.filter(
      (t) => t.status === "In Progress"
    ).length;
    const resolvedTickets = allTickets.filter(
      (t) => t.status === "Resolved"
    ).length;
    const closedTickets = allTickets.filter(
      (t) => t.status === "Closed"
    ).length;

    // Calculate average resolution time for resolved tickets
    const resolvedTicketsWithTime = allTickets.filter(
      (t) => t.status === "Resolved" && t.resolvedAt
    );
    const avgResolutionTime =
      resolvedTicketsWithTime.length > 0
        ? resolvedTicketsWithTime.reduce((sum, ticket) => {
            const created = new Date(ticket.createdAt).getTime();
            const resolved = new Date(ticket.resolvedAt!).getTime();
            return sum + (resolved - created);
          }, 0) /
          resolvedTicketsWithTime.length /
          (1000 * 60 * 60) // Convert to hours
        : 0;

    // Category breakdown
    const categoryStats = allTickets.reduce((acc, ticket) => {
      acc[ticket.category] = (acc[ticket.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Urgency breakdown
    const urgencyStats = allTickets.reduce((acc, ticket) => {
      acc[ticket.urgency] = (acc[ticket.urgency] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Recent tickets (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentTickets = allTickets.filter(
      (t) => new Date(t.createdAt) > sevenDaysAgo
    ).length;

    // High priority tickets
    const highPriorityTickets = allTickets.filter(
      (t) =>
        t.priority >= 4 && (t.status === "Open" || t.status === "In Progress")
    ).length;

    return NextResponse.json({
      summary: {
        total: totalTickets,
        open: openTickets,
        inProgress: inProgressTickets,
        resolved: resolvedTickets,
        closed: closedTickets,
        avgResolutionHours: Math.round(avgResolutionTime * 100) / 100,
        recentTickets,
        highPriorityTickets,
      },
      categoryBreakdown: categoryStats,
      urgencyBreakdown: urgencyStats,
      statusDistribution: {
        Open: openTickets,
        "In Progress": inProgressTickets,
        Resolved: resolvedTickets,
        Closed: closedTickets,
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
