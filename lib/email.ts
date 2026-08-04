import { BrevoClient } from "@getbrevo/brevo";

const brevo = new BrevoClient({ apiKey: process.env.BREVO_API_KEY || "" });
const sender = {
  email: process.env.SENDER_EMAIL || "",
  name: process.env.SENDER_NAME || "Elizabeth Adefila",
};

interface ClientEmailData {
  to: string;
  clientName: string;
  serviceName: string;
  bookingReference: string;
  calBookingUrl: string;
}

interface AdminEmailData {
  clientName: string;
  clientEmail: string;
  company?: string;
  website?: string;
  industry?: string;
  country?: string;
  biggestChallenge: string;
  businessGoals: string;
  additionalNotes?: string;
  serviceName: string;
  bookingReference: string;
  adminEmail: string;
}

export async function sendClientConfirmationEmail(data: ClientEmailData) {
  const { to, clientName, serviceName, bookingReference, calBookingUrl } = data;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>You're booked with Elizabeth Adefila 🎉</title>
</head>
<body style="margin:0;padding:0;background:#FCFBF8;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FCFBF8;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #EBEAE5;">
          
          <!-- Header -->
          <tr>
            <td style="background:#111111;padding:40px;text-align:center;">
              <p style="margin:0;color:#C8A45C;font-size:10px;letter-spacing:4px;text-transform:uppercase;font-weight:600;">The Visibility Architect</p>
              <h1 style="margin:12px 0 0;color:#FCFBF8;font-size:28px;font-weight:300;font-family:Georgia,serif;letter-spacing:-0.02em;">Elizabeth Adefila</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:48px 40px;">
              <p style="margin:0 0 8px;color:#C46B48;font-size:10px;letter-spacing:4px;text-transform:uppercase;font-weight:600;">Application Received</p>
              <h2 style="margin:0 0 24px;color:#111111;font-size:32px;font-weight:300;font-family:Georgia,serif;letter-spacing:-0.02em;">You're In 🎉</h2>
              
              <p style="margin:0 0 24px;color:#5F6368;font-size:15px;line-height:1.7;">
                Hi ${clientName},
              </p>
              <p style="margin:0 0 24px;color:#5F6368;font-size:15px;line-height:1.7;">
                Thank you for applying to work with Elizabeth. Your application for <strong style="color:#111111;">${serviceName}</strong> has been received and reviewed.
              </p>
              <p style="margin:0 0 32px;color:#5F6368;font-size:15px;line-height:1.7;">
                The next step is to select a date and time that works best for you. Click the button below to access Elizabeth's calendar and secure your slot.
              </p>

              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="padding:8px 0 32px;">
                    <a href="${calBookingUrl}" style="display:inline-block;background:#C46B48;color:#FCFBF8;font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase;text-decoration:none;padding:16px 36px;">
                      Select Your Date &amp; Time →
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Booking Details -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F4F0;border:1px solid #EBEAE5;margin:0 0 32px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="margin:0 0 16px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">Booking Details</p>
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding:6px 0;border-bottom:1px solid #EBEAE5;">
                          <span style="color:#5F6368;font-size:12px;">Service</span>
                        </td>
                        <td style="padding:6px 0;border-bottom:1px solid #EBEAE5;text-align:right;">
                          <span style="color:#111111;font-size:12px;font-weight:600;">${serviceName}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;">
                          <span style="color:#5F6368;font-size:12px;">Reference</span>
                        </td>
                        <td style="padding:6px 0;text-align:right;">
                          <span style="color:#C46B48;font-size:12px;font-weight:600;font-family:monospace;">${bookingReference}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Preparation Tips -->
              <p style="margin:0 0 12px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">How to Prepare</p>
              <ul style="margin:0 0 32px;padding-left:20px;color:#5F6368;font-size:14px;line-height:2;">
                <li>Reflect on your top 3 business goals for the next 6 months</li>
                <li>Note the biggest storytelling/visibility gaps you've noticed</li>
                <li>Bring any current content or social profiles you'd like reviewed</li>
                <li>Come with curiosity — this session is a strategic deep dive</li>
              </ul>

              <p style="margin:0 0 4px;color:#5F6368;font-size:14px;line-height:1.7;">
                Need to reschedule? Use the link provided in your calendar confirmation email after booking.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F5F4F0;border-top:1px solid #EBEAE5;padding:24px 40px;text-align:center;">
              <p style="margin:0 0 4px;color:#5F6368;font-size:11px;">© ${new Date().getFullYear()} Elizabeth Adefila · The Visibility Architect</p>
              <p style="margin:0;color:#5F6368;font-size:11px;">
                Reference: <span style="color:#C46B48;font-family:monospace;">${bookingReference}</span>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  return brevo.transactionalEmails.sendTransacEmail({
    sender,
    to: [{ email: to }],
    subject: `You're booked with Elizabeth Adefila 🎉 — ${bookingReference}`,
    htmlContent: html,
  });
}

export async function sendAdminNotificationEmail(data: AdminEmailData) {
  const {
    clientName,
    clientEmail,
    company,
    website,
    industry,
    country,
    biggestChallenge,
    businessGoals,
    additionalNotes,
    serviceName,
    bookingReference,
    adminEmail,
  } = data;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>New Application — ${bookingReference}</title>
</head>
<body style="margin:0;padding:0;background:#FCFBF8;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FCFBF8;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #EBEAE5;">
          
          <!-- Header -->
          <tr>
            <td style="background:#111111;padding:32px 40px;">
              <p style="margin:0;color:#C8A45C;font-size:10px;letter-spacing:4px;text-transform:uppercase;font-weight:600;">Admin Notification</p>
              <h1 style="margin:8px 0 0;color:#FCFBF8;font-size:22px;font-weight:400;font-family:Georgia,serif;">New Booking Application</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 24px;color:#C46B48;font-size:13px;font-weight:600;">
                Reference: <span style="font-family:monospace;">${bookingReference}</span>
              </p>

              <p style="margin:0 0 16px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">Client Information</p>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F4F0;border:1px solid #EBEAE5;margin:0 0 32px;">
                <tr><td style="padding:20px;">
                  <table width="100%">
                    <tr>
                      <td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Name</span> <strong style="color:#111111;font-size:12px;">${clientName}</strong></td>
                    </tr>
                    <tr>
                      <td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Email</span> <strong style="color:#111111;font-size:12px;">${clientEmail}</strong></td>
                    </tr>
                    ${company ? `<tr><td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Company</span> <strong style="color:#111111;font-size:12px;">${company}</strong></td></tr>` : ""}
                    ${website ? `<tr><td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Website</span> <strong style="color:#111111;font-size:12px;">${website}</strong></td></tr>` : ""}
                    ${industry ? `<tr><td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Industry</span> <strong style="color:#111111;font-size:12px;">${industry}</strong></td></tr>` : ""}
                    ${country ? `<tr><td style="padding:5px 0;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Country</span> <strong style="color:#111111;font-size:12px;">${country}</strong></td></tr>` : ""}
                  </table>
                </td></tr>
              </table>

              <p style="margin:0 0 16px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">Selected Service</p>
              <p style="margin:0 0 32px;background:#111111;color:#FCFBF8;padding:12px 20px;font-size:13px;font-weight:600;">${serviceName}</p>

              <p style="margin:0 0 16px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">Qualification Responses</p>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F4F0;border:1px solid #EBEAE5;margin:0 0 32px;">
                <tr><td style="padding:20px;">
                  <p style="margin:0 0 8px;color:#5F6368;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Biggest Challenge</p>
                  <p style="margin:0 0 20px;color:#111111;font-size:14px;line-height:1.6;border-left:3px solid #C46B48;padding-left:12px;">${biggestChallenge}</p>
                  <p style="margin:0 0 8px;color:#5F6368;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Business Goals</p>
                  <p style="margin:0 0 20px;color:#111111;font-size:14px;line-height:1.6;border-left:3px solid #C8A45C;padding-left:12px;">${businessGoals}</p>
                  ${additionalNotes ? `<p style="margin:0 0 8px;color:#5F6368;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Additional Notes</p><p style="margin:0;color:#111111;font-size:14px;line-height:1.6;border-left:3px solid #EBEAE5;padding-left:12px;">${additionalNotes}</p>` : ""}
                </td></tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F5F4F0;border-top:1px solid #EBEAE5;padding:20px 40px;text-align:center;">
              <p style="margin:0;color:#5F6368;font-size:11px;">Elizabeth Adefila · Admin Notification · ${new Date().toUTCString()}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  return brevo.transactionalEmails.sendTransacEmail({
    sender,
    to: [{ email: adminEmail }],
    subject: `📋 New Booking Application — ${clientName} · ${serviceName} [${bookingReference}]`,
    htmlContent: html,
  });
}

interface ContactEmailData {
  name: string;
  email: string;
  subject?: string;
  message: string;
  adminEmail: string;
}

export async function sendContactEmail(data: ContactEmailData) {
  const { name, email, subject, message, adminEmail } = data;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>New Contact Form Submission</title>
</head>
<body style="margin:0;padding:0;background:#FCFBF8;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FCFBF8;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #EBEAE5;">
          
          <!-- Header -->
          <tr>
            <td style="background:#111111;padding:32px 40px;">
              <p style="margin:0;color:#C8A45C;font-size:10px;letter-spacing:4px;text-transform:uppercase;font-weight:600;">Contact Form Submission</p>
              <h1 style="margin:8px 0 0;color:#FCFBF8;font-size:22px;font-weight:400;font-family:Georgia,serif;">New Message Received</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 16px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">Sender Details</p>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F4F0;border:1px solid #EBEAE5;margin:0 0 32px;">
                <tr><td style="padding:20px;">
                  <table width="100%">
                    <tr>
                      <td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Name</span> <strong style="color:#111111;font-size:12px;">${name}</strong></td>
                    </tr>
                    <tr>
                      <td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Email</span> <strong style="color:#111111;font-size:12px;">${email}</strong></td>
                    </tr>
                    <tr><td style="padding:5px 0;border-bottom:1px solid #EBEAE5;"><span style="color:#5F6368;font-size:12px;width:120px;display:inline-block;">Subject</span> <strong style="color:#111111;font-size:12px;">${subject}</strong></td></tr>
                  </table>
                </td></tr>
              </table>

              <p style="margin:0 0 16px;color:#111111;font-size:10px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">Message</p>
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F4F0;border:1px solid #EBEAE5;">
                <tr><td style="padding:20px;">
                  <p style="margin:0;color:#111111;font-size:14px;line-height:1.6;white-space:pre-wrap;">${message}</p>
                </td></tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F5F4F0;border-top:1px solid #EBEAE5;padding:20px 40px;text-align:center;">
              <p style="margin:0;color:#5F6368;font-size:11px;">Elizabeth Adefila · Contact Notification · ${new Date().toUTCString()}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  return brevo.transactionalEmails.sendTransacEmail({
    sender,
    to: [{ email: adminEmail }],
    replyTo: { email },
    subject: `✉️ New Contact Message from ${name}`,
    htmlContent: html,
  });
}

