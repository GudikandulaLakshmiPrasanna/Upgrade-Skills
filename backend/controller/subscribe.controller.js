import nodemailer from "nodemailer";

// 🎯 ఈమెయిల్ పంపడానికి Nodemailer ట్రాన్స్‌పోర్టర్ సెటప్
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "classnotwo1223@gmail.com", // 👈 నీ ఒరిజినల్ జిమెయిల్ ఐడి
    pass: "rqzxknvsbktoinkc", // 👈 ⚠️ స్పేస్‌లు లేకుండా రాయి అన్నా
  },
});

export const handleSubscription = async (req, res) => {
  try {
    const { email } = req.body;

    // ఒకవేళ ఫ్రంటెండ్ నుండి ఈమెయిల్ రాకపోతే
    if (!email) {
      return res.status(400).json({ status: "error", message: "Please provide a valid email address!" });
    }

    console.log("🚀 Subsrciption  email is sending to you Email Account:", email);

    // 🎯 ఈమెయిల్ కంటెంట్ ఆప్షన్స్
    const mailOptions = {
      from: '"UpgradeSkills 🔥" <gudikandulalakshmiprasanna@gmail.com>',
      to: email.trim(), 
      subject: "Welcome to UpgradeSkills! 🎉 Subscription Successful",
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; color: #333; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #ec4899; margin: 0; font-size: 28px;">UpgradeSkills 🔥</h1>
          </div>
          <hr style="border: 0; border-top: 1px solid #eeeeee; margin-bottom: 25px;" />
          <h2 style="color: #111827; margin-top: 0;">Hello Learner! 👋</h2>
          <p style="font-size: 16px; line-height: 1.6; color: #4b5563;">
            Thank you for subscribing to <b>UpgradeSkills</b>. You have successfully unlocked premium access to updates on our top programming courses!
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #4b5563;">
            Keep upgrading your technical skills every single day with our expert-led modules.
          </p>
          <div style="margin: 30px 0; text-align: center;">
            <a href="http://localhost:5173" style="background-color: #ec4899; color: white; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 6px; display: inline-block;">Explore Courses</a>
          </div>
          <hr style="border: 0; border-top: 1px solid #eeeeee; margin-top: 25px; margin-bottom: 20px;" />
          <p style="font-size: 14px; color: #9ca3af; margin: 0;">
            Best Regards,<br />
            <b style="color: #4b5563;">UpgradeSkills Team</b>
          </p>
        </div>
      `,
    };

    // 🚀 నోడ్‌మెయిలర్ ద్వారా నేరుగా మెయిల్ పంపేస్తున్నాం!
    await transporter.sendMail(mailOptions);
    console.log("✅ SUCCESS: The email went to the Your Email Account!");
    
    return res.status(200).json({ status: "success", message: "Subscription Email Sent Successfully!" });

  } catch (error) {
    console.error("❌ NODEMAILER ERROR DETAILS:", error.message);
    return res.status(500).json({ status: "error", message: `Mail sending failed: ${error.message}` });
  }
};