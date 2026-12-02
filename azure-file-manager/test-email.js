
require("dotenv").config();

const { sendOtpEmail } = require("./services/email.service");

const testEmail = async () => {
    try {
        await sendOtpEmail(
            process.env.EMAIL_USER,
            "123456"
        );

        console.log("Test email sent successfully!");

    } catch (error) {
        console.error("Test failed:", error.message);
    }
};

testEmail();
