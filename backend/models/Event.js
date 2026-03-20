import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  query: {
    type: String,
    required: true
  },
  venueName: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  estimatedCost: {
    type: String,
    required: true
  },
  whyItFits: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Event', eventSchema);
