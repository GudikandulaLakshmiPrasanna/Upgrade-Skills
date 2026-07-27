import mongoose from "mongoose";

const FileSchema = new mongoose.Schema({
  title: { type: String, required: true },    // ex: "Module 1 Notes PDF" or "Video 1"
  fileUrl: { type: String, required: true }   // ex: "/materials/js-m1-f1.pdf"
});

const ModuleSchema = new mongoose.Schema({
  moduleName: { type: String, required: true }, //ex: "Module 1: Introduction to JavaScript"
  files: [FileSchema] // 👈 I modele inside 5 files array
});

const CourseMaterialSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true }, // old book model id link
  courseName: { type: String, required: true },
  modules: [ModuleSchema] // 👈 all 100 modules are entered into this
});

export default mongoose.model("CourseMaterial", CourseMaterialSchema);