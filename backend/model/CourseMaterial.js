import mongoose from "mongoose";

const FileSchema = new mongoose.Schema({
  title: { type: String, required: true },    // ఉదా: "Module 1 Notes PDF" లేదా "Video 1"
  fileUrl: { type: String, required: true }   // ఉదా: "/materials/js-m1-f1.pdf"
});

const ModuleSchema = new mongoose.Schema({
  moduleName: { type: String, required: true }, // ఉదా: "Module 1: Introduction to JavaScript"
  files: [FileSchema] // 👈 ఒక్కో మోడ్యూల్ లోపల ఉండే 5 ఫైల్స్ అరే
});

const CourseMaterialSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true }, // నీ పాత బుక్ మోడల్ ఐడీ లింక్
  courseName: { type: String, required: true },
  modules: [ModuleSchema] // 👈 నువ్వు అడిగిన 100 మోడ్యూల్స్ అన్నీ ఇందులోకి వెళ్తాయి అన్నా
});

export default mongoose.model("CourseMaterial", CourseMaterialSchema);