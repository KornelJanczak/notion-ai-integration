import { Module } from '@nestjs/common';
import { LangchainIntegrationService } from './langchain-integration.service';
import { LangchainIntegrationController } from './langchain-integration.controller';

@Module({
  controllers: [LangchainIntegrationController],
  providers: [LangchainIntegrationService],
})
export class LangchainIntegrationModule {}
