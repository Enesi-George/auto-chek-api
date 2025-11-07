import { Module } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

@Module({
  providers: [
    {
      provide: 'AXIOS_INSTANCE',
      useFactory: (): AxiosInstance => {
        return axios.create({ timeout: 10000 });
      },
    },
  ],
  exports: ['AXIOS_INSTANCE'],
})
export class HttpModule {}
