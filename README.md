# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running the Application

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Configure Email Environment Variables (IMPORTANT):**
    *   Before running the app, you **MUST** configure your email settings in a `.env` file. See the "Email Configuration (Contact Form)" section below for details. Failure to do this will result in errors when using the contact form.
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
    The application will be available at http://localhost:9002 (or the port specified in the `dev` script).

## Email Configuration (Contact Form)

The contact form uses Nodemailer to send emails via a Server Action (`src/actions/send-email.ts`). To make this work, you **MUST** configure your email service provider's credentials in the `.env` file at the root of the project.

**Create or update the `.env` file with the following variables (replace placeholders with your actual credentials):**

```dotenv
# Email Server Configuration (REQUIRED - Replace with your actual credentials)
EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
# Set to true for port 465 (SSL), false for 587 (TLS/STARTTLS) or other non-SSL ports
EMAIL_SERVER_SECURE=false
EMAIL_SERVER_USER=your-email@example.com
EMAIL_SERVER_PASSWORD=your-email-password-or-app-password
# Optional: Specify a different "From" address if needed, otherwise defaults to EMAIL_SERVER_USER
# Make sure this address is verified with your email provider if required (e.g., Resend, SendGrid).
# EMAIL_FROM="IIIT Pune Placements <no-reply@example.com>"
```

**Explanation:**

*   `EMAIL_SERVER_HOST`: The hostname of your SMTP server (e.g., `smtp.gmail.com`, `smtp.resend.com`).
*   `EMAIL_SERVER_PORT`: The port number for your SMTP server (common ports are 465 for SSL, 587 for TLS/STARTTLS).
*   `EMAIL_SERVER_SECURE`: Set to `true` if using SSL (typically port 465), otherwise `false`.
*   `EMAIL_SERVER_USER`: Your email account username (often your full email address).
*   `EMAIL_SERVER_PASSWORD`: Your email account password or an **App Password** if using services like Gmail with 2FA enabled. **Using App Passwords is highly recommended for security.**
*   `EMAIL_FROM` (Optional): The email address that will appear in the "From" field. If not provided, it defaults to `EMAIL_SERVER_USER`.

**Important Notes:**

*   **Restart the Server:** After creating or modifying the `.env` file, you **MUST** restart the development server (`npm run dev`) for the changes to take effect.
*   **Security:**
    *   **Never commit your `.env` file directly to version control (like Git).** Ensure your `.gitignore` file includes `.env`.
    *   Use **App Passwords** or dedicated API keys instead of your main account password whenever possible. Refer to your email provider's documentation for creating them.

**Troubleshooting the "Email service is not configured" error:**

If you see an error message like "Email service is not configured on the server" when submitting the contact form, it means the environment variables listed above are missing or incorrect in your `.env` file. Please double-check the file, ensure all required values are present, and restart your development server.

## IIIT Pune Logo

The application header (`src/components/layout/header.tsx`) currently uses a placeholder SVG for the IIIT Pune logo because image files cannot be directly added in this environment. To use the actual logo:

1.  Obtain the logo image file (e.g., `iiitp-logo.png`).
2.  Create a `public/logos` directory in your project if it doesn't exist.
3.  Place the logo file inside `public/logos`.
4.  In `src/components/layout/header.tsx`, uncomment the `Image` component line and comment out or remove the `<IiitpLogoPlaceholder />` line:
    ```tsx
    // Replace placeholder with actual logo if available
    <Image src="/logos/iiitp-logo.png" alt="IIIT Pune Logo" width={32} height={32} className="h-8 w-8 shrink-0" />
    {/* <IiitpLogoPlaceholder /> */}
    ```
