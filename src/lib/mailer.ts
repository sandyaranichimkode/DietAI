import nodemailer from 'nodemailer';

export async function sendDietPlanEmail(
  userEmail: string,
  meals: { type: string; name: string; calories: number; protein: number; carbs: number; fats: number }[],
  totalCalories: number,
  healthFlag: string
) {
  const { SMTP_EMAIL, SMTP_PASSWORD } = process.env;

  if (!SMTP_EMAIL || !SMTP_PASSWORD) {
    console.error("No SMTP configuration found. Skipping email delivery.");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail', // You can change this to any provider (Brevo, Resend SMTP, Sendgrid, etc.)
      auth: {
        user: SMTP_EMAIL,
        pass: SMTP_PASSWORD,
      },
    });

    const mealHtml = meals.map(m => `
      <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; margin-bottom: 12px; border: 1px solid #e2e8f0;">
        <h3 style="color: #6366f1; margin-top: 0; margin-bottom: 4px; font-size: 14px; text-transform: uppercase;">${m.type}</h3>
        <h2 style="color: #0f172a; margin-top: 0; font-size: 18px;">${m.name}</h2>
        <div style="display: flex; gap: 12px; margin-top: 12px;">
          <span style="background-color: #fff; border: 1px solid #e2e8f0; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px; color: #334155;">🔥 ${m.calories} kcal</span>
          <span style="background-color: #fff; border: 1px solid #c7d2fe; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px; color: #4338ca;">🥩 ${m.protein}g Protein</span>
          <span style="background-color: #fff; border: 1px solid #a7f3d0; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px; color: #059669;">🥖 ${m.carbs}g Carbs</span>
          <span style="background-color: #fff; border: 1px solid #fde68a; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px; color: #d97706;">🥑 ${m.fats}g Fats</span>
        </div>
      </div>
    `).join('');

    const htmlContent = `
    <div style="font-family: 'Inter', system-ui, sans-serif; max-width: 600px; margin: 0 auto; color: #334155;">
      <div style="text-align: center; padding: 32px 0;">
        <h1 style="color: #0f172a; font-size: 28px; margin-bottom: 8px;">Your AI Dietician Plan is Ready!</h1>
        <p style="font-size: 16px; color: #64748b; margin-top: 0;">Tailored directly to your latest medical flags.</p>
        
        <div style="margin-top: 24px; display: inline-block; background-color: ${healthFlag.includes('Optimal') ? '#d1fae5' : '#fee2e2'}; padding: 8px 16px; border-radius: 20px;">
           <span style="color: ${healthFlag.includes('Optimal') ? '#059669' : '#dc2626'}; font-weight: bold; font-size: 14px;">Diagnosed Status: ${healthFlag}</span>
        </div>
      </div>

      <div style="background-color: #ffffff; padding: 32px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
         <h2 style="color: #0f172a; border-bottom: 2px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 24px;">Daily Recommendation: ${totalCalories} Calories</h2>
         ${mealHtml}
      </div>

      <p style="text-align: center; margin-top: 32px; font-size: 12px; color: #94a3b8;">
        Generated autonomously by DietAI © 2024<br/>
        This is an automated message, please do not reply.
      </p>
    </div>
    `;

    const mailOptions = {
      from: `"DietAI System" <${SMTP_EMAIL}>`,
      to: userEmail,
      subject: `Your Personalized Health & Diet Plan (${totalCalories} kcal)`,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully: ", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending diet email:", error);
    return false;
  }
}
