import { Test, TestingModule } from '@nestjs/testing';
import { LangchainIntegrationService } from './langchain-integration.service';

describe('LangchainIntegrationService', () => {
  let service: LangchainIntegrationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LangchainIntegrationService],
    }).compile();

    service = module.get<LangchainIntegrationService>(
      LangchainIntegrationService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
