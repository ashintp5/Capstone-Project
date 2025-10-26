import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    maxlength: [100, 'Project name cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  members: [{
    type: String,
    trim: true
  }],
  createdBy: {
    type: String,
    default: 'System'
  }
}, { 
  timestamps: true 
});

// Add index for better performance
projectSchema.index({ name: 1 });

export default mongoose.model('Project', projectSchema);