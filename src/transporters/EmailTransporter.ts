import { CreateEmailRequest, DraftEmail, Email } from '../models/types';

export interface EmailTransporter {
  sendEmail(email: DraftEmail | CreateEmailRequest): Promise<Email>;
}
