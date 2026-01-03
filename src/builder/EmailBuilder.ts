import { Address, Attachment, DraftEmail, Header } from '../models/types';

export class EmailBuilder {
  private email: Partial<DraftEmail> = {};

  constructor() {
    this.email = {
      to: [],
      cc: [],
      bcc: [],
      attachments: [],
      additional_headers: [],
    };
  }

  public setFrom(email: string, name?: string): this {
    this.email.from = { email, name };
    return this;
  }

  public addTo(email: string, name?: string): this {
    this.email.to?.push({ email, name });
    return this;
  }

  public addCc(email: string, name?: string): this {
    this.email.cc?.push({ email, name });
    return this;
  }

  public addBcc(email: string, name?: string): this {
    this.email.bcc?.push({ email, name });
    return this;
  }

  public setSubject(subject: string): this {
    this.email.subject = subject;
    return this;
  }

  public setText(text: string): this {
    this.email.text = text;
    return this;
  }

  public setHtml(html: string): this {
    this.email.html = html;
    return this;
  }

  public addAttachment(name: string, type: string, content: string): this {
    this.email.attachments?.push({ name, type, content });
    return this;
  }

  public addHeader(key: string, value: string): this {
    this.email.additional_headers?.push({ key, value });
    return this;
  }

  public setSendBefore(date: Date): this {
    this.email.send_before = date.toISOString();
    return this;
  }

  public build(): DraftEmail {
    if (!this.email.from) {
      throw new Error('Sender (From) address is required.');
    }
    if (
      (!this.email.to || this.email.to.length === 0) &&
      (!this.email.cc || this.email.cc.length === 0) &&
      (!this.email.bcc || this.email.bcc.length === 0)
    ) {
      throw new Error('At least one recipient (To, Cc, or Bcc) is required.');
    }
    if (!this.email.subject) {
      throw new Error('Subject is required.');
    }
    if (!this.email.text && !this.email.html) {
      throw new Error('Email content (Text or HTML) is required.');
    }

    return this.email as DraftEmail;
  }
}
