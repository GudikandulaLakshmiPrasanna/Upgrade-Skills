import nodemailer from "nodemailer";

// Transporter configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS, 
  },
});

// ✅ Transporter ని క్రియేట్ చేసిన తర్వాత క్రింద verify చెక్ పెట్టాలి
transporter.verify((error, success) => {
  if (error) {
    console.log("❌ Gmail Connection Failed:", error.message);
  } else {
    console.log("✅ Nodemailer Ready to send emails!");
  }
});

export const handleContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Checking inputs
    if (!name || !email || !message) {
      return res.status(400).json({ status: "error", message: "Please fill all fields (Name, Email, Message)!" });
    }

    console.log(`📩 New contact message from: ${name} (${email})`);

    // Mail options with replyTo added
    const mailOptions = {
      from: `"UpgradeSkills Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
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

    // Sending mail
    await transporter.sendMail(mailOptions);
    console.log("✅ SUCCESS: Contact message sent to email!");

    return res.status(200).json({ status: "success", message: "Message Sent Successfully! We will contact you soon." });

  } catch (error) {
    console.error("❌ CONTACT MAIL ERROR:", error.message);
    return res.status(500).json({ status: "error", message: `Failed to send message: ${error.message}` });
  }
};