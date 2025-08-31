import { Controller, Post } from '@nestjs/common';
import { LangchainIntegrationService } from './langchain-integration.service';

@Controller('langchain-integration')
export class LangchainIntegrationController {
  constructor(
    private readonly langchainIntegrationService: LangchainIntegrationService,
  ) {}

  @Post('agent')
  createNotes() {
    return this.langchainIntegrationService.initAgent();
  }
}
