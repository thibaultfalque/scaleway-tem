import axios, { AxiosInstance } from 'axios';
import nodemailer from 'nodemailer';
import { ScalewayTransporter } from '../src/transporters/ScalewayTransporter';
import { SmtpTransporter } from '../src/transporters/SmtpTransporter';
import { EmailClient } from '../src/client/EmailClient';
import { EmailBuilder } from '../src/builder/EmailBuilder';

jest.mock('axios');
jest.mock('nodemailer');

const mockedAxios = axios as jest.Mocked<typeof axios>;
const mockedNodemailer = nodemailer as jest.Mocked<typeof nodemailer>;

describe('Transporters', () => {
  const email = new EmailBuilder()
    .setFrom('sender@example.com')
    .addTo('recipient@example.com')
    .setSubject('Test')
    .setText('Test')
    .build();

  describe('ScalewayTransporter', () => {
    const config = {
      secretKey: 'test-secret',
      projectId: 'test-project',
    };

    it('should send an email successfully via Scaleway', async () => {
      const mockResponse = {
        data: {
          emails: [
            {
              id: 'email-id',
              status: 'new',
            },
          ],
        },
      };

      const mockPost = jest.fn().mockResolvedValue(mockResponse);
      // Create a mock Axios instance with just the post method we need
      const mockClient = { post: mockPost } as unknown as AxiosInstance;

      // Inject the mock client
      const transporter = new ScalewayTransporter(config, mockClient);
      const client = new EmailClient(transporter);

      const result = await client.sendEmail(email);

      expect(mockPost).toHaveBeenCalledWith('/emails', expect.objectContaining({
        ...email,
        project_id: 'test-project',
      }));
      expect(result.id).toBe('email-id');
    });
  });

  describe('SmtpTransporter', () => {
    const config = {
      host: 'localhost',
      port: 1025,
    };

    it('should send an email successfully via SMTP', async () => {
      const mockSendMail = jest.fn().mockResolvedValue({ messageId: 'smtp-id' });
      mockedNodemailer.createTransport.mockReturnValue({
        sendMail: mockSendMail,
      } as unknown as nodemailer.Transporter);

      const transporter = new SmtpTransporter(config);
      const client = new EmailClient(transporter);

      const result = await client.sendEmail(email);

      expect(mockSendMail).toHaveBeenCalledWith(expect.objectContaining({
        from: 'sender@example.com',
        to: ['recipient@example.com'],
        subject: 'Test',
      }));
      expect(result.id).toBe('smtp-id');
      expect(result.status).toBe('sent');
    });
  });
});
