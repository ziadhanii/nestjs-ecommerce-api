export const resetPasswordTemplate = (code: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:40px 0;">
    <tr>
      <td align="center">
        <table
          width="600"
          cellpadding="0"
          cellspacing="0"
          style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.08);"
        >
          <tr>
            <td
              align="center"
              style="background:#2563eb;padding:30px;color:#ffffff;"
            >
              <h1 style="margin:0;font-size:28px;">
                Ecommerce-Nest.JS
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding:40px 35px;">
              <h2 style="margin-top:0;color:#111827;">
                Reset Your Password
              </h2>

              <p style="color:#4b5563;font-size:16px;line-height:1.7;">
                We received a request to reset the password associated with your account.
                Use the verification code below to continue the password reset process.
              </p>

              <div
                style="
                  margin:30px 0;
                  padding:20px;
                  text-align:center;
                  background:#f8fafc;
                  border:2px dashed #2563eb;
                  border-radius:10px;
                "
              >
                <span
                  style="
                    font-size:32px;
                    font-weight:bold;
                    letter-spacing:8px;
                    color:#2563eb;
                  "
                >
                  ${code}
                </span>
              </div>

              <p style="color:#4b5563;font-size:15px;line-height:1.7;">
                This verification code is valid for a limited time.
                If you did not request a password reset, you can safely ignore this email.
              </p>

              <p style="color:#4b5563;font-size:15px;line-height:1.7;">
                For security reasons, never share this code with anyone.
              </p>
            </td>
          </tr>

          <tr>
            <td
              align="center"
              style="
                background:#f9fafb;
                padding:20px;
                color:#6b7280;
                font-size:13px;
              "
            >
              © ${new Date().getFullYear()} Ecommerce-Nest.JS
              <br />
              Secure Authentication System
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
