const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const multer = require('multer'); // For file handling
const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());
const upload = multer(); // Simple memory storage

app.post('/send', upload.single('myFile'), (req, res) => {
    console.log("REQUEST RECEIVED");
    const { to, cc, bcc, message } = req.body;
      console.log("BODY:", req.body);
  console.log("FILE:", req.file);

    // Simple transporter setup
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASS
        }
    });

    let mailOptions = {
        from: process.env.EMAIL,
        to: to,
        cc: cc,
        bcc: bcc,
        subject: 'Assignment 3 Email',
        text: message,
        attachments: req.file ? [{ filename: req.file.originalname, content: req.file.buffer }] : []
    };

    transporter.sendMail(mailOptions, (err, info) => {
        if (err) {
            console.log("mail error",err)
           return res.status(500).send(err.message);

        } else {
            res.send("Email sent successfully!");
        }
    });
});

// app.listen(5000, () => console.log("Server started on 5000"));

const PORT = 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server started on ${PORT}`);
});