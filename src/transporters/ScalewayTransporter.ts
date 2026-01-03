import axios, { AxiosInstance } from 'axios';
import { CreateEmailRequest, DraftEmail, Email } from '../models/types';
import { EmailTransporter } from './EmailTransporter';

export type ScalewayRegion = 'fr-par';

export interface ScalewayConfig {
  secretKey: string;
  projectId: string;
  region?: ScalewayRegion;
}

export class ScalewayTransporter implements EmailTransporter {
  private readonly client: AxiosInstance;
  private readonly projectId: string;
  private readonly region: ScalewayRegion;

  constructor(config: ScalewayConfig, client?: AxiosInstance) {
    this.projectId = config.projectId;
    this.region = config.region || 'fr-par';

    this.client =
      client ||
      axios.create({
        baseURL: `https://api.scaleway.com/transactional-email/v1alpha1/regions/${this.region}`,
        headers: {
          'X-Auth-Token': config.secretKey,
          'Content-Type': 'application/json',
        },
      });
  }

  public async sendEmail(email: DraftEmail | CreateEmailRequest): Promise<Email> {
    const requestBody: CreateEmailRequest = {
      ...email,
      project_id: (email as CreateEmailRequest).project_id || this.projectId,
    };

    try {
      const response = await this.client.post<{ emails: Email[] }>('/emails', requestBody);
      return response.data.emails[0];
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(
          `Scaleway API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`
        );
      }
      throw error;
    }
  }

  public async getEmail(emailId: string): Promise<Email> {
    try {
      const response = await this.client.get<Email>(`/emails/${emailId}`);
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(
          `Scaleway API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`
        );
      }
      throw error;
    }
  }
}
