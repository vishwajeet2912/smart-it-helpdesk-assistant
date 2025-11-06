export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export type SupportTicket = {
  _id: string;
  userId: string;
  userEmail: string;
  description: string;
  urgency: "low" | "medium" | "high";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  createdAt: string;
  updatedAt: string;
  ticketNumber: string;
};

export type CreateTicketRequest = {
  userId: string;
  userEmail: string;
  description: string;
  urgency: "low" | "medium" | "high";
};

export type UpdateTicketRequest = {
  userId: string;
  status?: "Open" | "In Progress" | "Resolved" | "Closed";
  urgency?: "low" | "medium" | "high";
};
