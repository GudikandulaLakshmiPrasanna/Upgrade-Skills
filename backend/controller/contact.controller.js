import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// this can be used becausee alreadyy the nodemailer transmaler is there
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS, 
  },
});

export const handleContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    //  checking the imputs are came or not
    if (!name || !email || !message) {
      return res.status(400).json({ status: "error", message: "Please fill all fields (Name, Email, Message)!" });
    }

    console.log(`📩 new content messagee was came: ${name} (${email})`);

    //  checking the mail format design
    const mailOptions = {
      from: `"UpgradeSkills Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // 👈 యూజర్ పంపే మెసేజ్ నీకు చేరాలి కాబట్టి ఇక్కడ నీ మెయిల్ ఐడే ఉండాలి అన్నా
      subject: `📩 New Contact Query from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; padding: 25px; color: #333; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #ec4899; margin-top: 0;">New Contact Message 🔥</h2>
          <hr style="border: 0; border-top: 1px solid #eee;" />
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Message:</b></p>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; border-left: 4px solid #ec4899;">
            ${message}
          </div>
        </div>
      `,
    };

    // sending mail
    await transporter.sendMail(mailOptions);
    console.log("✅ SUCCESS: contact message was sent to email!");

    return res.status(200).json({ status: "success", message: "Message Sent Successfully! We will contact you soon." });

  } catch (error) {
    console.error("❌ CONTACT MAIL ERROR:", error.message);
    return res.status(500).json({ status: "error", message: `Failed to send message: ${error.message}` });
  }
};