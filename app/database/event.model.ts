import mongoose, { Schema, Document, Model } from 'mongoose';

// TypeScript interface for Event document
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Event schema definition
const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    overview: {
      type: String,
      required: [true, 'Overview is required'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
    },
    time: {
      type: String,
      required: [true, 'Time is required'],
    },
    mode: {
      type: String,
      required: [true, 'Mode is required'],
      trim: true,
    },
    audience: {
      type: String,
      required: [true, 'Audience is required'],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, 'Agenda is required'],
    },
    organizer: {
      type: String,
      required: [true, 'Organizer is required'],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, 'Tags are required'],
    },
  },
  { timestamps: true } // Enable automatic timestamps
);

/**
 * Pre-save hook to handle slug generation, date validation, and time formatting.
 * - Generates a URL-friendly slug from the title if the title is modified.
 * - Validates that the date is a valid ISO-formatted date string.
 * - Ensures that the time follows a HH:MM format.
 */
EventSchema.pre<IEvent>('save', function (next) {
  // Generate slug only if the title has changed
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '') // Remove invalid characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-'); // Remove consecutive hyphens
  }

  // Validate and normalize date to ISO format
  if (this.isModified('date')) {
    const d = new Date(this.date);
    if (isNaN(d.getTime())) {
      return next(new Error('Invalid date format.'));
    }
    this.date = d.toISOString();
  }

  // Validate time format (HH:MM)
  if (this.isModified('time')) {
    if (!/^\d{2}:\d{2}$/.test(this.time)) {
      return next(new Error('Invalid time format. Use HH:MM.'));
    }
  }

  next();
});

// Add a unique index to the slug field for efficient lookups.
EventSchema.index({ slug: 1 }, { unique: true });

// Create and export the Event model, reusing the existing model if it exists.
const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;