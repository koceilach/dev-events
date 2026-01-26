import mongoose, { Schema, Document, Model } from 'mongoose';
import { IEvent } from './event.model'; // Import the Event interface for type safety

// TypeScript interface for Booking document
export interface IBooking extends Document {
  eventId: IEvent['_id']; // Reference to the Event document
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Booking schema definition
const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event', // Establishes a reference to the 'Event' model
      required: [true, 'Event ID is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      // Simple regex for email validation
      match: [/.+@.+\..+/, 'Please enter a valid email address'],
    },
  },
  { timestamps: true } // Enable automatic timestamps
);

/**
 * Pre-save hook to verify that the referenced `eventId` exists.
 * - Throws an error if the `eventId` does not correspond to a valid Event.
 * - This ensures data integrity by preventing orphaned bookings.
 */
BookingSchema.pre<IBooking>('save', async function (next) {
  if (this.isModified('eventId')) {
    const Event = mongoose.model<IEvent>('Event');
    const eventExists = await Event.findById(this.eventId);

    if (!eventExists) {
      return next(new Error('The specified event does not exist.'));
    }
  }
  next();
});

// Add an index on eventId to speed up queries for bookings by event.
BookingSchema.index({ eventId: 1 });

// Create and export the Booking model, reusing the existing model if it exists.
const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;