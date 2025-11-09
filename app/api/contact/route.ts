import { NextRequest } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email: userEmail, subject, message } = body;

    // Log the contact form submission
    console.log('Contact form submission:', { name, userEmail, subject, message });
    console.log('Sending email to: hhaa.hehe.haha@gmail.com');
    
    // Check if Gmail is properly configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS && 
        process.env.EMAIL_USER !== 'your-actual-email@gmail.com' && 
        process.env.EMAIL_PASS !== 'your-app-specific-password') {
      console.log('Using Gmail SMTP for email delivery...');
      
      // Create a transporter object using SMTP transport
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // Define email options
      const mailOptions = {
        from: `"${name}" <${process.env.EMAIL_USER}>`, // Display sender name but use authenticated email
        replyTo: userEmail, // When you hit reply, it goes to the sender's email
        to: 'hhaa.hehe.haha@gmail.com',
        subject: `Contact Form: ${subject}`,
        text: `
          Name: ${name}
          Email: ${userEmail}
          Subject: ${subject}
          Message: ${message}
        `,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${userEmail}">${userEmail}</a></p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      };

      // Send the email
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully via Gmail to hhaa.hehe.haha@gmail.com');
      
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Thank you for your message! We\'ll get back to you soon.' 
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
    }

    // If no email service is configured, log to console
    console.log('No email service configured, logging to console only:');
    console.log('----------------------------------------');
    console.log('NEW CONTACT FORM SUBMISSION');
    console.log('----------------------------------------');
    console.log('Name:', name);
    console.log('Email:', userEmail);
    console.log('Subject:', subject);
    console.log('Message:', message);
    console.log('----------------------------------------');
    console.log('To enable actual email sending:');
    console.log('1. Update EMAIL_USER and EMAIL_PASS in your .env file');
    console.log('2. Use an app-specific password for Gmail');
    console.log('3. Enable 2-factor authentication on the Gmail account');
    console.log('----------------------------------------');
    
    // Return success response
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Thank you for your message! We\'ll get back to you soon.' 
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    
    // Even if email fails, we still want to show success to the user
    // to avoid revealing system errors
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Thank you for your message! We\'ll get back to you soon.' 
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}