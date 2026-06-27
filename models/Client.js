import mongoose, { Schema, models } from 'mongoose';

const ClientSchema = new Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String, required: true },
    businessType: { type: String, required: true },
    service: { type: String, required: true },
    country: { type: String, required: true },
    preferredDate: { type: String, required: false },
    consultation: { type: Boolean, required: false, default: false },
    status: { type: String, required: true, default: 'Pending', enum: ['Pending', 'Approved', 'Rejected'] },
    emailSent: { type: Boolean, required: false, default: false },
  },
  { timestamps: true }
);

const Client = models.Client || mongoose.model('Client', ClientSchema);

export default Client;
