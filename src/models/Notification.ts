import mongoose, { Schema, Document, Model } from "mongoose";

export interface INotification extends Document {
  type:
    | "ticket_update"
    | "comment_added"
    | "ticket_resolved"
    | "ticket_assigned";
  title: string;
  message: string;
  ticketId?: string;
  ticketNumber?: string;
  userId: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema: Schema<INotification> = new Schema(
  {
    type: {
      type: String,
      enum: [
        "ticket_update",
        "comment_added",
        "ticket_resolved",
        "ticket_assigned",
      ],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    ticketId: {
      type: String,
      required: false,
    },
    ticketNumber: {
      type: String,
      required: false,
    },
    userId: {
      type: String,
      required: true,
      index: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
NotificationSchema.index({ userId: 1, createdAt: -1 });
NotificationSchema.index({ userId: 1, isRead: 1 });

const NotificationModel: Model<INotification> =
  mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", NotificationSchema);

export default NotificationModel;
