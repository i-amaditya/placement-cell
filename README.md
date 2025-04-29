# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running the Application

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Run the development server**:
    ```bash
    npm run dev
    ```
    The application will be available at http://localhost:9002 (or the port specified in the `dev` script).

## Email Configuration (Contact Form)

The contact form uses Nodemailer to send emails via a Server Action (`src/actions/send-email.ts`). To make this work, you need to configure your email service provider's credentials in the `.env` file at the root of the project.

**Create or update the `.env` file with the following variables:**

```dotenv
# Email Server Configuration (replace with your actual credentials)
EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
# Set to true for port 465 (SSL), false for 587 (TLS/STARTTLS) or other non-SSL ports
EMAIL_SERVER_SECURE=false
EMAIL_SERVER_USER=your-email@example.com
EMAIL_SERVER_PASSWORD=your-email-password-or-app-password
# Optional: Specify a different "From" address if needed, otherwise defaults to EMAIL_SERVER_USER
# EMAIL_FROM="IIIT Pune Placements <no-reply@example.com>"
```

**Explanation:**

*   `EMAIL_SERVER_HOST`: The hostname of your SMTP server (e.g., `smtp.gmail.com`, `smtp.resend.com`).
*   `EMAIL_SERVER_PORT`: The port number for your SMTP server (common ports are 465 for SSL, 587 for TLS/STARTTLS).
*   `EMAIL_SERVER_SECURE`: Set to `true` if using SSL (typically port 465), otherwise `false`.
*   `EMAIL_SERVER_USER`: Your email account username (often your full email address).
*   `EMAIL_SERVER_PASSWORD`: Your email account password or an **App Password** if using services like Gmail with 2FA enabled. **Using App Passwords is highly recommended for security.**
*   `EMAIL_FROM` (Optional): The email address that will appear in the "From" field. If not provided, it defaults to `EMAIL_SERVER_USER`. Make sure this address is verified with your email provider if required (e.g., Resend, SendGrid).

**Important Security Note:**

*   **Never commit your `.env` file directly to version control (like Git).** Ensure your `.gitignore` file includes `.env`.
*   Use **App Passwords** or dedicated API keys instead of your main account password whenever possible. Refer to your email provider's documentation for creating them.

**Restart the development server** after adding or modifying the `.env` file for the changes to take effect.
