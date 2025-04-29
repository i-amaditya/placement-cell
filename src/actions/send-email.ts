// src/actions/send-email.ts
'use server';

import { z } from "zod";
import nodemailer from 'nodemailer';

// Define the input schema for validation
const contactFormSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject is too short"),
  message: z.string().min(10, "Message is too short"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

type ActionResult = {
  success: boolean;
  error?: string;
};

// The Server Action
export async function sendContactEmail(formData: ContactFormData): Promise<ActionResult> {
  // Validate the input data
  const validatedFields = contactFormSchema.safeParse(formData);

  // If validation fails, return an error
  if (!validatedFields.success) {
    // Construct a more specific error message if needed, or just use the first issue
    const firstError = validatedFields.error.errors[0]?.message || "Invalid input.";
    return { success: false, error: firstError };
  }

  const { name, email, subject, message } = validatedFields.data;
  const recipientEmail = "adityagupta@iiitp.ac.in"; // The target email address

  // **IMPORTANT**: Configure your email provider credentials securely in environment variables.
  // Ensure EMAIL_SERVER_HOST, EMAIL_SERVER_PORT, EMAIL_SERVER_USER, EMAIL_SERVER_PASSWORD, EMAIL_FROM are set in your .env file.
  const emailServerHost = process.env.EMAIL_SERVER_HOST;
  const emailServerPort = process.env.EMAIL_SERVER_PORT;
  const emailServerUser = process.env.EMAIL_SERVER_USER;
  const emailServerPassword = process.env.EMAIL_SERVER_PASSWORD;
  const emailFrom = process.env.EMAIL_FROM || emailServerUser; // Use EMAIL_FROM or fallback to USER

  if (!emailServerHost || !emailServerPort || !emailServerUser || !emailServerPassword || !emailFrom) {
    console.error("Email server environment variables are not configured.");
    return { success: false, error: "Email service is not configured on the server." };
  }

  const transporter = nodemailer.createTransport({
    host: emailServerHost,
    port: parseInt(emailServerPort, 10),
    secure: process.env.EMAIL_SERVER_SECURE === 'true', // true for 465, false for other ports like 587
    auth: {
      user: emailServerUser, // Your email service username
      pass: emailServerPassword, // Your email service password or API key
    },
  });

  const mailOptions = {
    from: `"IIIT Pune Placements" <${emailFrom}>`, // Verified sender address from environment
    replyTo: email, // User's email address from the form
    to: recipientEmail, // Recipient
    subject: `Contact Form Submission: ${subject}`, // Subject line from form, prefixed
    text: `
      New contact message from IIIT Pune Placements Hub:

      Name: ${name}
      Email: ${email}
      Subject: ${subject}

      Message:
      ${message}
    `,
    html: `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <hr>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${message}</p>
      <hr>
      <p><em>Received via IIIT Pune Placements Hub contact form.</em></p>
    `,
  };


  try {
    console.log("Attempting to send email...");
    // Verify transporter connection (optional, good for debugging)
    // await transporter.verify();
    // console.log("Server is ready to take our messages");

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully.");
    return { success: true };

  } catch (error) {
    console.error("Error sending email:", error);
    // Be cautious about exposing detailed error messages to the client
    // Log the full error server-side for debugging
    let clientErrorMessage = "Failed to send the message due to a server error.";
    if (error instanceof Error) {
        // Provide slightly more context if it's a generic auth error, but avoid specifics
        if (error.message.includes('authentication failed')) {
            clientErrorMessage = "Email server authentication failed. Please check server configuration.";
        }
    }

    return { success: false, error: clientErrorMessage };
  }
}
