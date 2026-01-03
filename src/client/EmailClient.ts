import { CreateEmailRequest, DraftEmail, Email } from '../models/types';
import { EmailTransporter } from '../transporters/EmailTransporter';

export class EmailClient {
  private transporter: EmailTransporter;

  constructor(transporter: EmailTransporter) {
    this.transporter = transporter;
  }

  /**
   * Send an email using the configured transporter.
   * @param email The email object.
   * @returns The result email object.
   */
  public async sendEmail(email: DraftEmail | CreateEmailRequest): Promise<Email> {
    return this.transporter.sendEmail(email);
  }

  /**
   * Switch the transporter at runtime.
   * @param transporter The new transporter to use.
   */
  public setTransporter(transporter: EmailTransporter): void {
    this.transporter = transporter;
  }
}
