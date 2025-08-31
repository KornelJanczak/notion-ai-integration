import { Test, TestingModule } from '@nestjs/testing';
import { LangchainIntegrationController } from './langchain-integration.controller';
import { LangchainIntegrationService } from './langchain-integration.service';

describe('LangchainIntegrationController', () => {
  let controller: LangchainIntegrationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LangchainIntegrationController],
      providers: [LangchainIntegrationService],
    }).compile();

    controller = module.get<LangchainIntegrationController>(
      LangchainIntegrationController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
