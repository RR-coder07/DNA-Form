//to connect .env file with app.js//
require('dotenv').config()

//to require express ??
const express = require("express");
const nodemailer = require('nodemailer');
const path = require('path');
//to access database connection //
const connectdatabase = require("./database");


const studentDetail = require('./model/studentdetailModel');
const { storage, multer } = require('./middleWare/multerConfig');
const fs = require('fs')


const upload = multer({storage : storage});

const app = express();
 app.use(express.json());
connectdatabase()


//fix of cors error
const cors =require("cors")
const allowedorigin ="http://localhost:5173"
app.use(cors({
    origin:allowedorigin
}))
app.get("/",(req,res)=>{
   res.status(200).json(  {
    message : " hey this is my webpage."
})
} );
// Nodemailer transporter



// get() api kehi linupara ma use huncha //
// post() api kehi dinu para ma use huncha //
// upload.single() single file ko lagi matra use huncha // 
app.post("/studentDetail", upload.single('filename'), async (req, res) => {
  console.log("file", req.file);
  console.log("body", req.body);

  let medium, tution, heardAbout;

  if (req.body.medium) {
    medium = typeof req.body.medium === "string" ? JSON.parse(req.body.medium) : req.body.medium;
  }

  if (req.body.tution) {
    tution = typeof req.body.tution === "string" ? JSON.parse(req.body.tution) : req.body.tution;
  }
  if (!tution) {
    return res.status(400).json({ message: "Please fill all the fields" });
  }

  if (req.body.heardAbout) {
    heardAbout = typeof req.body.heardAbout === "string" ? JSON.parse(req.body.heardAbout) : req.body.heardAbout;
  }

  const {
    fullname, email, dateofBirth, gender, whatsappNumber, otherNumber,
    fatherName, occupationFather, contactNumberFather,
    motherName, occupationMother, contactNumberMother,
    guardianName, guardianContactNumber, guardianrelation, guardianWhatsappNumber,
    presentProvince, presentLobule, presentWard, presentVillage,
    permanentProvince, permanentWard, permanentLobule, permanentVillage,
    schoolName, currentGrade, gradeInExam, gpa, schoolType,
    familyStudied, familyMemberName,
    newToClass, joinYear,
    suggestion
  } = req.body;


  if (!fullname || !email || !dateofBirth || !gender || !whatsappNumber || !otherNumber ||
      !fatherName || !occupationFather || !contactNumberFather ||
      !motherName || !occupationMother || !contactNumberMother ||
      !guardianName || !guardianContactNumber || !guardianrelation || !guardianWhatsappNumber ||
      !presentProvince || !presentLobule || !presentWard || !presentVillage ||
      !permanentProvince || !permanentWard || !permanentLobule || !permanentVillage ||
      !schoolName || !currentGrade || !gradeInExam || !gpa || !schoolType ||
      !medium || !tution || !heardAbout || !familyStudied || !newToClass
  ) {
    return res.status(400).json({ message: "Please fill all the fields" });
  }

  if (familyStudied === "Yes" && !familyMemberName) {
    return res.status(400).json({ message: "Please provide family member name" });
  }

  if (newToClass === "No" && !joinYear) {
    return res.status(400).json({ message: "Please provide join year" });
  }

  let filename;
  if (req.file) {
    filename = "http://localhost:7000/" + req.file.filename;
  }

  try {
    await studentDetail.create({
      fullname, email, dateofBirth, gender,
      whatsappNumber, otherNumber,
      fatherName, occupationFather, contactNumberFather,
      motherName, occupationMother, contactNumberMother,
      guardianName, guardianContactNumber, guardianrelation, guardianWhatsappNumber,
      presentProvince, presentLobule, presentWard, presentVillage,
      permanentProvince, permanentWard, permanentLobule, permanentVillage,
      filename,
      schoolName, currentGrade, gradeInExam, gpa, schoolType,
      medium, tution, heardAbout,
      familyStudied,
      familyMemberName: familyStudied === "Yes" ? familyMemberName : "",  
      newToClass,
      joinYear: newToClass === "No" ? joinYear : "",  
      suggestion
    });


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,   // your email
    pass: process.env.EMAIL_PASS    // app password, not Gmail password
  }
});


const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'hemshankar4444@gmail.com', // Your email address
      subject: `New Student Registration: ${fullname}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #2e7d32; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0;">Dev Narayan Academy</h1>
            <p style="color: white; margin: 5px 0 0 0;">New Student Registration</p>
          </div>
          
          <div style="padding: 20px; border: 1px solid #ddd;">
            <h2 style="color: #2e7d32;">Student Information</h2>
            <p><strong>Name:</strong> ${fullname}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>WhatsApp:</strong> ${whatsappNumber}</p>
            <p><strong>Current Grade:</strong> ${currentGrade}</p>
            
            <h2 style="color: #2e7d32; margin-top: 20px;">Parent Information</h2>
            <p><strong>Father's Name:</strong> ${fatherName}</p>
            <p><strong>Father's Contact:</strong> ${contactNumberFather}</p>
            <p><strong>Mother's Name:</strong> ${motherName}</p>
            <p><strong>Mother's Contact:</strong> ${contactNumberMother}</p>
            
            <p style="margin-top: 30px; font-style: italic;">
              This form was submitted on ${new Date().toLocaleDateString()}.
            </p>
          </div>
        </div>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);



    res.status(200).json({ message: "Post API successful" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
    console.log(error,"email not sent")
  }


   
});

// kehi linu parama find() method use huncha// 





app.get("/studentDetail", async (req,res)=>{
const studentdetails = await studentDetail.find() //return array
console.log(studentdetails)
res.status(200).json({
    message : "studentDetail feched successfully.",
    data : studentdetails
})
})





app.get("/studentDetail/:id", async(req,res)=>{
  
    const id = req.params.id // params capture the id from the url
const studentdetail = await studentDetail.findById(id) //find the id which is capture from the url
 
if(!studentdetail){
      res.status(404).json({
        message : "something went wrong.",

    })
 }

 res.status(200).json({
    message : "id feched successfully",
    data : studentdetail

 })
 
}) 




app.delete("/studentDetail/:id", async (req, res) => {
    const id = req.params.id;

    try {
    
        const studentdetail = await studentDetail.findById(id);
        if (!studentdetail) {
            return res.status(404).json({ message: "StudentDetail not found" });
        }

        if (studentdetail.filename) {
            const filePath = `./storage/${studentdetail.filename.split('/').pop()}`; 
            fs.unlink(filePath, (err) => {
                if (err) {
                    console.log("Failed to delete file:", err);
                } else {
                    console.log("File deleted successfully");
                }
            });
        }

        
        await studentDetail.findByIdAndDelete(id);

        res.status(200).json({ message: "StudentDetail deleted successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong" });
    }
});





// user can access img src//
// localhost:3000/ritesh-Screenshot_22-11-2024_6467_www.youtube.com.jpeg //

app.use(express.static("./storage"))
// its a port 3000 messsage //
app.listen(process.env.PORT,()=>{
    console.log("nodejs project has been started .")
})

//mongodb+srv://mongodb-user:<db_password>@cluster0.5xr2y.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

