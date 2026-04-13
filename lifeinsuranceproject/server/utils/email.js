const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: process.env.ETHEREAL_USER,
        pass: process.env.ETHEREAL_PASS
    }
  });
};

const sendOTP = async (email, otp) => {
  const transporter = createTransporter();
  const mailOptions = {
    from: '"Secure Life Insurance System" <noreply@insurance.mock>',
    to: email,
    subject: 'Your Verification OTP',
    text: `Your OTP for verification is: ${otp}. It is valid for 10 minutes.`
  };
  
  const info = await transporter.sendMail(mailOptions);
  console.log("Message sent: %s", info.messageId);
  // Preview only available when sending through an Ethereal account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

module.exports = { sendOTP };
