import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosInstance } from 'axios';

@Injectable()
export class RapidApiService {
  private readonly logger = new Logger(RapidApiService.name);
  private readonly host: string;
  private readonly key?: string;

  constructor(
    @Inject('AXIOS_INSTANCE') private readonly http: AxiosInstance,
    private readonly config: ConfigService,
  ) {
    this.host = this.config.get<string>('RAPIDAPI_HOST', 'vin-lookup2.p.rapidapi.com');
    this.key = this.config.get<string>('RAPIDAPI_KEY');
  }

  async vinLookup(vin: string): Promise<any | null> {
    if (!this.key) {
      this.logger.warn('RAPIDAPI_KEY not set. Skipping external VIN lookup.');
      return null;
    }
    try {
      const url = `https://${this.host}/vehicle-lookup`;
      const res = await this.http.get(url, {
        params: { vin },
        headers: {
          'x-rapidapi-host': this.host,
          'x-rapidapi-key': this.key,
        },
      });
      return res.data;
    } catch (err: any) {
      this.logger.error(`VIN lookup failed: ${err?.message ?? err}`);
      return null;
    }
  }
}
