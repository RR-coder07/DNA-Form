const mongoose = require('mongoose')


const studentdetailSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  whatsappNumber: { type: String, required: true },
  otherNumber: { type: String, required: true },
  email: { type: String, required: true },
  dateofBirth: { type: String, required: true },
  gender: { type: String, required: true },
  fatherName: { type: String, required: true },
  occupationFather: { type: String, required: true },
  contactNumberFather: { type: String, required: true },
  motherName: { type: String, required: true },
  occupationMother: { type: String, required: true },
  contactNumberMother: { type: String, required: true },
  guardianName: { type: String, required: true },
  guardianrelation: { type: String, required: true },
  guardianContactNumber: { type: String, required: true },
  guardianWhatsappNumber: { type: String, required: true },
  presentProvince: { type: String, required: true },
  presentLobule: { type: String, required: true },
  presentWard: { type: String, required: true },
  presentVillage: { type: String, required: true },
  permanentProvince: { type: String, required: true },
  permanentLobule: { type: String, required: true },
  permanentWard: { type: String, required: true },
  permanentVillage: { type: String, required: true },
  filename: { type: String },
  schoolName: { type: String, required: true },
  currentGrade: { type: String, required: true },
  gradeInExam: { type: String, required: true },
  gpa: { type: String, required: true },
  schoolType: { type: String, required: true },
  medium: { type: Object, required: true }, // store nested object
  tution: { type: Object, required: true },
  heardAbout: { type: Object, required: true },
  familyStudied: { type: String },
  familyMemberName: { type: String },
  newToClass: { type: String, required: true },
  joinYear: { type: String },
  suggestion: { type: String }
});


const studentDetail = mongoose.model('StudentDetail',studentdetailSchema)
module.exports = studentDetail