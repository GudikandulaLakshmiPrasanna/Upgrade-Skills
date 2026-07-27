import nodemailer from "nodemailer";

// 🎯 మన నోడ్‌మెయిలర్ ట్రాన్స్‌పోర్టర్ (ఆల్రెడీ నీ యాప్ పాస్‌వర్డ్ సెట్ అయి ఉంది కాబట్టి ఇదే వాడుకోవచ్చు)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "classnotwo1223@gmail.com", 
    pass: "rqzxknvsbktoinkc", // 👈 నీ 16 అักษరాల యాప్ పాస్‌వర్డ్
  },
});

export const handleContactForm = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // ఇన్పుట్స్ అన్నీ వచ్చాయో లేదో చెక్ చేస్తున్నాం
    if (!name || !email || !message) {
      return res.status(400).json({ status: "error", message: "Please fill all fields (Name, Email, Message)!" });
    }

    console.log(`📩 new content messagee was came: ${name} (${email})`);

    // 🎯 నీకు వచ్చే మెయిల్ ఫార్మాట్ డిజైన్
    const mailOptions = {
      from: `"UpgradeSkills Contact Form" <classnotwo1223@gmail.com>`,
      to: "classnotwo1223@gmail.com", // 👈 యూజర్ పంపే మెసేజ్ నీకు చేరాలి కాబట్టి ఇక్కడ నీ మెయిల్ ఐడే ఉండాలి అన్నా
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

    // మెయిల్ పంపుతున్నాం
    await transporter.sendMail(mailOptions);
    console.log("✅ SUCCESS: contact message was sent to email!");

    return res.status(200).json({ status: "success", message: "Message Sent Successfully! We will contact you soon." });

  } catch (error) {
    console.error("❌ CONTACT MAIL ERROR:", error.message);
    return res.status(500).json({ status: "error", message: `Failed to send message: ${error.message}` });
  }
};