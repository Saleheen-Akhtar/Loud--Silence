import { NextRequest } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    // Default recipient
    const recipientEmail = 'hhaa.hehe.haha@gmail.com';

    // Construct Subject & Message based on Type
    let subjectLine = 'New Form Submission';
    let textContent = '';
    let htmlContent = '<h2>New Submission</h2>';

    if (type === 'booking') {
      subjectLine = `Booking Request: ${data.name}`;
      textContent = `
        Name: ${data.name}
        Email: ${data.email}
        Organization: ${data.organization || 'N/A'}
        Event Type: ${data.eventType || 'N/A'}
        Date: ${data.eventDate || 'N/A'}
        Budget: ${data.budget || 'N/A'}
        Details: ${data.details || 'N/A'}
      `;
      htmlContent = `
        <h2>New Booking Request</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
        <p><strong>Organization:</strong> ${data.organization || 'N/A'}</p>
        <p><strong>Event Type:</strong> ${data.eventType || 'N/A'}</p>
        <p><strong>Date:</strong> ${data.eventDate || 'N/A'}</p>
        <p><strong>Budget:</strong> ${data.budget || 'N/A'}</p>
        <p><strong>Details:</strong><br/>${data.details?.replace(/\n/g, '<br/>') || 'N/A'}</p>
      `;
    } else if (type === 'demo') {
      subjectLine = `Demo Submission: ${data.artistName}`;
      textContent = `
        Artist Name: ${data.artistName}
        Email: ${data.email}
        Link: ${data.link}
        Description: ${data.description || 'N/A'}
      `;
      htmlContent = `
        <h2>New Demo Submission</h2>
        <p><strong>Artist Name:</strong> ${data.artistName}</p>
        <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
        <p><strong>Demo Link:</strong> <a href="${data.link}">${data.link}</a></p>
        <p><strong>Description:</strong><br/>${data.description?.replace(/\n/g, '<br/>') || 'N/A'}</p>
      `;
    } else {
      // Fallback for generic contact
      subjectLine = `Contact: ${data.subject || 'New Message'}`;
      textContent = `Name: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`;
      htmlContent = `<h2>New Message</h2><p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Message:</strong> ${data.message}</p>`;
    }

    console.log(`Processing ${type} submission...`);

    // Check configuration
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: `"${data.name || data.artistName || 'Site Visitor'}" <${process.env.EMAIL_USER}>`,
        replyTo: data.email,
        to: recipientEmail,
        subject: subjectLine,
        text: textContent,
        html: htmlContent,
      };

      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully.');
    } else {
      console.warn('SMTP credentials missing. Logging output only.');
      console.log('--- EMAIL PREVIEW ---');
      console.log('To:', recipientEmail);
      console.log('Subject:', subjectLine);
      console.log('Body:', textContent);
      console.log('---------------------');
    }

    return new Response(JSON.stringify({ success: true, message: 'Received successfully' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('API Error:', error);
    return new Response(JSON.stringify({ success: false, message: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
