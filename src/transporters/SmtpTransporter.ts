import nodemailer, { Transporter, SendMailOptions } from 'nodemailer';
import { CreateEmailRequest, DraftEmail, Email } from '../models/types';
import { EmailTransporter } from './EmailTransporter';

export interface SmtpConfig {
  host: string;
  port: number;
  secure?: boolean;
  auth?: {
    user: string;
    pass: string;
  };
}

export class SmtpTransporter implements EmailTransporter {
  private transporter: Transporter;

  constructor(config: SmtpConfig) {
    this.transporter = nodemailer.createTransport(config);
  }

  public async sendEmail(email: DraftEmail | CreateEmailRequest): Promise<Email> {
    const mailOptions: SendMailOptions = {
      from: email.from.name ? `"${email.from.name}" <${email.from.email}>` : email.from.email,
      to: email.to?.map((addr) => (addr.name ? `"${addr.name}" <${addr.email}>` : addr.email)),
      cc: email.cc?.map((addr) => (addr.name ? `"${addr.name}" <${addr.email}>` : addr.email)),
      bcc: email.bcc?.map((addr) => (addr.name ? `"${addr.name}" <${addr.email}>` : addr.email)),
      subject: email.subject,
      text: email.text,
      html: email.html,
      headers: email.additional_headers?.reduce((acc, header) => {
        acc[header.key] = header.value;
        return acc;
      }, {} as Record<string, string>),
      attachments: email.attachments?.map((att) => ({
        filename: att.name,
        content: att.content,
        encoding: 'base64',
        contentType: att.type,
      })),
    };

    const info = await this.transporter.sendMail(mailOptions);

    // Return a mock Email object compatible with Scaleway's interface
    return {
      id: info.messageId,
      message_id: info.messageId,
      project_id: 'smtp-mock-project',
      mail_from: email.from.email,
      mail_rcpt: email.to?.[0]?.email || 'unknown',
      rcpt_type: 'to',
      subject: email.subject || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      status: 'sent',
      try_count: 1,
      last_tries: [],
      flags: [],
    };
  }
}
