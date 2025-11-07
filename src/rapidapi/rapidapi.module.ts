import { Module } from '@nestjs/common';
import { HttpModule } from './http.module';
import { RapidApiService } from './rapidapi.service';

@Module({
  imports: [HttpModule],
  providers: [RapidApiService],
  exports: [RapidApiService],
})
export class RapidApiModule {}
