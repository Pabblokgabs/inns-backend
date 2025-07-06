import jwt from "jsonwebtoken";
import SibApiV3Sdk from "sib-api-v3-sdk";
import dotenv from "dotenv";

dotenv.config(); 

const brevoClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = brevoClient.authentications["api-key"];
apiKey.apiKey = process.env.BREVO_API_KEY;

const generateOTP = async (email, res) => {

  const code = Math.floor(100000 + Math.random() * 9000).toString();

  const token = jwt.sign({ email, code }, process.env.EMAIL_ACTIVATION_SECRET, {
    expiresIn: "5m",
  });

  const transactionalEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

  const sendSmtpEmail = {
    to: [{ email }],
    sender: {
      name: process.env.BREVO_SENDER_NAME || "kgabs",
      email: process.env.BREVO_SENDER_EMAIL,
    },
    subject: "Verification Code",
    htmlContent: `
      <p>Hi there,</p>
      <p>Thanks for registering at kgabs.</p>
      <p><strong>Use the code below to verify your registration:</strong></p>
      <h2>${code}</h2>
      <p>This code will expire in 5 minutes.</p>
      <br/>
      <p>If you did not request this, please ignore this email.</p>
    `,
  };

  try {
    await transactionalEmailApi.sendTransacEmail(sendSmtpEmail);

    return res.status(201).json({
      success: true,
      token,
    });
  } catch (error) {
    console.error("❌ Failed to send email via Brevo:", error.response?.text || error.message);

    return res.status(500).json({
      success: false,
      error: "Failed to send verification email. Please try again.",
    });
  }
};


export default generateOTP;