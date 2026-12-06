const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic HTML escaping helper to safely render user input inside email HTML
const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// POST /api/book - Handle appointment booking and send email notification
app.post('/api/book', async (req, res) => {
  const { name, phone, service, date, time } = req.body;

  if (!name || !phone || !service || !date || !time) {
    return res.status(400).json({
      success: false,
      message: 'All booking fields are required.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Glowora Booking Concierge" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New Appointment Request: ${service} - ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #f7d6d0; border-radius: 12px; overflow: hidden; color: #333;">
          <div style="background-color: #2a0a18; padding: 24px 32px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 3px; text-transform: uppercase;">Glowora</h1>
            <p style="color: #f9a8d4; margin: 6px 0 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">New Appointment Request</p>
          </div>
          <div style="padding: 28px 32px; background-color: #ffffff;">
            <p style="margin-top: 0; font-size: 15px; color: #555;">
              A new client appointment has been requested via the Glowora website:
            </p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; color: #6b7280; width: 40%;">Client Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; color: #6b7280;">Phone Number</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${escapeHtml(phone)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; color: #6b7280;">Requested Service</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #d85a7f; font-weight: 600;">${escapeHtml(service)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; font-weight: 600; color: #6b7280;">Preferred Date</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f3f4f6; color: #111827;">${escapeHtml(date)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #6b7280;">Preferred Time</td>
                <td style="padding: 10px 0; color: #111827;">${escapeHtml(time)}</td>
              </tr>
            </table>
          </div>
          <div style="background-color: #FDF1F0; padding: 16px 32px; text-align: center; font-size: 12px; color: #6b7280;">
            Glowora Luxury Beauty &amp; Skincare Salon
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error sending booking email:', error);
    return res.status(500).json({ success: false });
  }
});

app.listen(PORT, () => {
  console.log(`Glowora backend server running on http://localhost:${PORT}`);
});
