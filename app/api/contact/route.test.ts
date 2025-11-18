import { POST } from './route';
import { NextRequest } from 'next/server';
import nodemailer from 'nodemailer';

jest.mock('nodemailer');

describe('POST /api/contact', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = {
      ...originalEnv,
      EMAIL_USER: 'test@example.com',
      EMAIL_PASS: 'password',
    };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('should return a 500 error when email sending fails', async () => {
    // Arrange
    const mockedSendMail = jest.fn().mockRejectedValue(new Error('Failed to send email'));
    (nodemailer.createTransport as jest.Mock).mockReturnValue({
      sendMail: mockedSendMail,
    });

    const requestBody = {
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Test Subject',
      message: 'Test Message',
    };

    const request = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Act
    const response = await POST(request);

    // Assert
    expect(response.status).toBe(500);
    const responseBody = await response.json();
    expect(responseBody.success).toBe(false);
    expect(responseBody.message).toBe('An error occurred while sending the email.');
  });
});
