import mongoose from "mongoose";

// 1. File Schema
const FileSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, "File title is required"] 
  },
  fileUrl: { 
    type: String, 
    required: [true, "File URL is required"] 
  }
});

// 2. Module Schema
const ModuleSchema = new mongoose.Schema({
  moduleName: { 
    type: String, 
    required: [true, "Module name is required"] 
  },
  files: [FileSchema] // Array of files inside module
});

// 3. Main Course Material Schema
const CourseMaterialSchema = new mongoose.Schema(
  {
    courseId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Book", // Make sure this matches your Book/Course model name
      required: true,
      unique: true // Prevents duplicate material documents for the same course
    },
    courseName: { 
      type: String, 
      required: true 
    },
    modules: [ModuleSchema]
  },
  { 
    timestamps: true // Automatically adds createdAt and updatedAt fields
  }
);

export default mongoose.model("CourseMaterial", CourseMaterialSchema);