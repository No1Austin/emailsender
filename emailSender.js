const nodemailer = require("nodemailer");

async function sendEmail() {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: "austinamadi.e@gmail.com",
        pass: "amtc kwjn dcfc vhnf"
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    console.log("Checking connection...");
    await transporter.verify();
    console.log("Connection successful.");

    const info = await transporter.sendMail({
      from: "austinamadi.e@gmail.com",
      to: "edmarkaustin@gmail.com",
      subject: "Test Email from Node.js",
      text: "Hello! This email was sent using Nodemailer."
    });

    console.log("Email sent successfully:", info.response);
  } catch (error) {
    console.log("Error:", error);
  }
}

sendEmail();