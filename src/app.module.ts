import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LangchainIntegrationModule } from './langchain-integration/langchain-integration.module';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    LangchainIntegrationModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        TAVILY_API_KEY: Joi.string().required(),
        OPENAI_API_KEY: Joi.string().required(),
        LANGSMITH_API_KEY: Joi.string().required(),
        LANGSMITH_ENDPOINT: Joi.string().uri().required(),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
