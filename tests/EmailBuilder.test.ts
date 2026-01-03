import { EmailBuilder } from '../src/builder/EmailBuilder';

describe('EmailBuilder', () => {
  it('should build a valid email', () => {
    const email = new EmailBuilder()
      .setFrom('sender@example.com', 'Sender')
      .addTo('recipient@example.com', 'Recipient')
      .setSubject('Test Subject')
      .setText('Test Body')
      .build();

    expect(email).toEqual({
      from: { email: 'sender@example.com', name: 'Sender' },
      to: [{ email: 'recipient@example.com', name: 'Recipient' }],
      cc: [],
      bcc: [],
      subject: 'Test Subject',
      text: 'Test Body',
      attachments: [],
      additional_headers: [],
    });
  });

  it('should throw error if sender is missing', () => {
    const builder = new EmailBuilder()
      .addTo('recipient@example.com')
      .setSubject('Test')
      .setText('Test');
    expect(() => builder.build()).toThrow('Sender (From) address is required.');
  });

  it('should throw error if recipient is missing', () => {
    const builder = new EmailBuilder()
      .setFrom('sender@example.com')
      .setSubject('Test')
      .setText('Test');
    expect(() => builder.build()).toThrow('At least one recipient (To, Cc, or Bcc) is required.');
  });

  it('should throw error if subject is missing', () => {
    const builder = new EmailBuilder()
      .setFrom('sender@example.com')
      .addTo('recipient@example.com')
      .setText('Test');
    expect(() => builder.build()).toThrow('Subject is required.');
  });

  it('should throw error if content is missing', () => {
    const builder = new EmailBuilder()
      .setFrom('sender@example.com')
      .addTo('recipient@example.com')
      .setSubject('Test');
    expect(() => builder.build()).toThrow('Email content (Text or HTML) is required.');
  });
});
