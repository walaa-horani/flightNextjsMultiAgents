import { resend } from "@/lib/resend";

interface BookingDetails {
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  amount: number;
}

export async function sendConfirmationEmail(
  to: string,
  booking: BookingDetails
) {
  const formattedDate = new Date(booking.departureTime).toLocaleString(
    "en-US",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  const formattedAmount = (booking.amount / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 6px rgba(0,0,0,0.07);">
          <!-- Header -->
          <tr>
            <td style="background-color:#C10016;padding:32px 40px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;letter-spacing:1px;">SKY-PASS</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Your gateway to the skies</p>
            </td>
          </tr>

          <!-- Confirmation Badge -->
          <tr>
            <td style="padding:40px 40px 20px;text-align:center;">
              <div style="display:inline-block;background-color:#ecfdf5;border-radius:50%;width:64px;height:64px;line-height:64px;text-align:center;font-size:32px;">
                &#10003;
              </div>
              <h2 style="margin:16px 0 4px;color:#18181b;font-size:24px;font-weight:700;">Booking Confirmed</h2>
              <p style="margin:0;color:#71717a;font-size:15px;">Your e-ticket details are below</p>
            </td>
          </tr>

          <!-- Flight Details -->
          <tr>
            <td style="padding:0 40px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fafafa;border:1px solid #e4e4e7;border-radius:8px;">
                <tr>
                  <td style="padding:24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding-bottom:16px;border-bottom:1px solid #e4e4e7;">
                          <p style="margin:0 0 4px;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Flight Number</p>
                          <p style="margin:0;color:#18181b;font-size:20px;font-weight:700;">${booking.flightNumber}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:16px 0;border-bottom:1px solid #e4e4e7;">
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="45%" style="vertical-align:top;">
                                <p style="margin:0 0 4px;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:1px;">From</p>
                                <p style="margin:0;color:#18181b;font-size:16px;font-weight:600;">${booking.origin}</p>
                              </td>
                              <td width="10%" style="text-align:center;vertical-align:middle;color:#C10016;font-size:18px;">&#9992;</td>
                              <td width="45%" style="vertical-align:top;text-align:right;">
                                <p style="margin:0 0 4px;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:1px;">To</p>
                                <p style="margin:0;color:#18181b;font-size:16px;font-weight:600;">${booking.destination}</p>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:16px 0;border-bottom:1px solid #e4e4e7;">
                          <p style="margin:0 0 4px;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Departure</p>
                          <p style="margin:0;color:#18181b;font-size:16px;font-weight:600;">${formattedDate}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-top:16px;">
                          <p style="margin:0 0 4px;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Amount Paid</p>
                          <p style="margin:0;color:#C10016;font-size:22px;font-weight:700;">${formattedAmount}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 40px;background-color:#fafafa;border-top:1px solid #e4e4e7;text-align:center;">
              <p style="margin:0 0 4px;color:#71717a;font-size:13px;">Thank you for choosing Sky-Pass</p>
              <p style="margin:0;color:#a1a1aa;font-size:12px;">&copy; ${new Date().getFullYear()} Sky-Pass. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const { error } = await resend.emails.send({
    from: "Sky-Pass <onboarding@resend.dev>",
    to,
    subject: `Booking Confirmed - Flight ${booking.flightNumber} | Sky-Pass`,
    html,
  });

  if (error) {
    console.error("Failed to send confirmation email:", error);
    throw new Error("Failed to send confirmation email");
  }
}
