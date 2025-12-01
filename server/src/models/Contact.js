import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    phoneNumber: { type: String, required: true, unique: true },
    countryCode: { type: String, default: '91' },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: [
        'follow-up',
        'call-back',
        'hot-lead',
        'cold-lead',
        'meeting-booked',
        'not-interested',
        'new'
      ],
      default: 'new'
    },
    notes: { type: String },
    followUpDate: { type: Date },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    importedVia: { type: String, enum: ['csv', 'manual'], default: 'manual' }
  },
  { timestamps: true }
);

contactSchema.index({ phoneNumber: 1 });
contactSchema.index({ followUpDate: 1 });
contactSchema.index({ tags: 1 });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;

