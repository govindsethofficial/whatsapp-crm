import mongoose from 'mongoose';

const messageLogSchema = new mongoose.Schema(
  {
    contact: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
    phoneNumber: { type: String, required: true },
    payload: { type: mongoose.Schema.Types.Mixed },
    messageType: { type: String, enum: ['text', 'pdf'], required: true },
    templateName: { type: String },
    messageText: { type: String },
    mediaIds: [{ type: String }],
    status: {
      type: String,
      enum: ['queued', 'sent', 'delivered', 'failed'],
      default: 'queued'
    },
    error: { type: String }
  },
  { timestamps: true }
);

messageLogSchema.index({ phoneNumber: 1, createdAt: -1 });

const MessageLog = mongoose.model('MessageLog', messageLogSchema);

export default MessageLog;

