const nodemailer = require("nodemailer");

const sendMail = async (toEmail, fullname, token) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: "elissa.macejkovic0@ethereal.email",
      pass: "8d94kbWHxQUHvQPCne",
    },
  });

  const verifyLink = `http://localhost:3000/verify-email?token=${token}`;

  const mailOptions = {
    from: '"EduCourse App" <elissa.macejkovic0@ethereal.email>',
    to: toEmail,
    subject: "Verifikasi Email EduCourse",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
        <h2 style="color: #e74c3c;">Halo ${fullname}!</h2>
        <p>Terima kasih sudah mendaftar di EduCourse.</p>
        <p>Klik tombol di bawah untuk verifikasi email kamu:</p>
        <a href="${verifyLink}"
        style="display:inline-block; padding:12px 24px; background:#e74c3c;
                  color:white; text-decoration:none; border-radius:6px;">
          Verifikasi Email
        </a>
        <p style="color:#888; font-size:12px; margin-top:16px;">
          Atau copy link ini: ${verifyLink}
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  console.log(`✅ Email verifikasi terkirim ke ${toEmail}`);
};

module.exports = sendMail;
