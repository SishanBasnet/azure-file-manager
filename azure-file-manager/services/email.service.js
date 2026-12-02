
const nodemailer = require("nodemailer");

// Configure Gmail SMTP
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Send OTP verification email
const sendOtpEmail = async (email, otp) => {
    try {
        const info = await transporter.sendMail({
            from: `"CloudVault" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "CloudVault - Email Verification",
            text: `Your CloudVault verification code is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 25px;">
                    <h2 style="color: #2563eb;">Welcome to CloudVault!</h2>

                    <p>Thank you for registering. Use the verification code below to verify your email address.</p>

                    <div style="background: #f1f5f9; padding: 20px; text-align: center; border-radius: 8px;">
                        <h1 style="letter-spacing: 8px; color: #2563eb;">
                            ${otp}
                        </h1>
                    </div>

                    <p>This code expires in <strong>5 minutes</strong>.</p>

                    <p>If you did not request this code, you can ignore this email.</p>

                    <hr>

                    <p style="color: #64748b; font-size: 12px;">
                        CloudVault - Secure Cloud File Management
                    </p>
                </div>
            `
        });

        console.log("Verification email sent:", info.messageId);

        return true;

    } catch (error) {
        console.error("Email sending failed:", error.message);
        throw error;
    }
};

module.exports = {
    sendOtpEmail
};
