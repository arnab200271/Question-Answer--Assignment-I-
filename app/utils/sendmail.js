const transporter = require("../config/email.config");

const sendmail = async (user,token) => {
  const link = `http://localhost:9988/api/v1/auth/verify?token=${token}`;
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: user.email,
    subject: "OTP - Verify your account",
    text: "",
    html: `
   <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
  <div style="max-width: 500px; margin: auto; background: #ffffff; border-radius: 8px; padding: 20px; text-align: center;">

    <h2 style="color: #333;">Email Verification</h2>

    <p style="color: #555; font-size: 14px;">
      Dear <strong>${user.name}</strong>,
    </p>

    <p style="color: #555; font-size: 14px;">
      Thank you for signing up with us. To complete your registration, please verify your email address by click this verification lonk below:
    </p>

    <div style="margin: 20px 0;">
      <span style="display: inline-block; background-color: #13d65e; color: #ffffff; padding: 12px 25px; font-size: 22px; letter-spacing: 2px; border-radius: 5px;">
       <h3>Click to verify:</h3><a href="${link}">${link}</a>
      </span>
    </div>

   

    <p style="color: #999; font-size: 12px;">
      If you did not request this, please ignore this email.
    </p>

    <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />

    <p style="font-size: 12px; color: #aaa;">
      © ${new Date().getFullYear()} Course perchesing. All rights reserved.
    </p>

  </div>
</div>
`,
  });
  return link;
};
module.exports = sendmail;
