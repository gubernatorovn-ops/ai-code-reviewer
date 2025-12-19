import { Injectable, Logger } from '@nestjs/common';
import { OpenAIService, CodeReviewResult } from '../openai/openai.service';
import { ReviewCodeDto } from './review.dto';

@Injectable()
export class ReviewService {
  private readonly logger = new Logger(ReviewService.name);

  constructor(private openAIService: OpenAIService) {}

  async reviewCode(dto: ReviewCodeDto, customApiKey?: string): Promise<CodeReviewResult> {
    const severity = dto.severity || 'normal';
    this.logger.log(`Reviewing ${dto.language} code (${dto.code.length} chars) with ${severity} severity`);

    const startTime = Date.now();

    try {
      const result = await this.openAIService.reviewCode(dto.code, dto.language, severity, customApiKey);

      const duration = Date.now() - startTime;
      this.logger.log(`Review completed in ${duration}ms. Score: ${result.score}/10`);

      return result;

    } catch (error) {
      this.logger.error(`Review failed: ${error.message}`);
      throw error;
    }
  }

  getSupportedLanguages(): string[] {
    return [
      'javascript',
      'typescript',
      'python',
      'ruby',
      'go',
      'rust',
      'java',
      'csharp',
      'php',
      'sql',
      'html',
      'css',
      'shell',
      'other'
    ];
  }

  async chat(messages: Array<{ role: string; content: string }>, customApiKey?: string): Promise<{ message: string }> {
    this.logger.log(`Processing chat request with ${messages.length} messages`);

    const startTime = Date.now();

    try {
      const result = await this.openAIService.chat(messages, customApiKey);

      const duration = Date.now() - startTime;
      this.logger.log(`Chat completed in ${duration}ms`);

      return result;

    } catch (error) {
      this.logger.error(`Chat failed: ${error.message}`);
      throw error;
    }
  }
}
