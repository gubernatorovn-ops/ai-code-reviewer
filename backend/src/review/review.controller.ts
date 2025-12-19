import { Controller, Post, Get, Delete, Body, Param, HttpException, HttpStatus, UseGuards, Request, Headers } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ReviewService } from './review.service';
import { HistoryService } from './history.service';
import { ReviewCodeDto } from './review.dto';

@Controller('review')
@UseGuards(AuthGuard('jwt'))
export class ReviewController {
  constructor(
    private readonly reviewService: ReviewService,
    private readonly historyService: HistoryService,
  ) {}

  @Post()
  async reviewCode(@Request() req, @Headers('x-openai-key') customApiKey: string, @Body() dto: ReviewCodeDto) {
    try {
      const result = await this.reviewService.reviewCode(dto, customApiKey);

      // Сохраняем в историю пользователя
      this.historyService.addToHistory(req.user.id, {
        code: dto.code.substring(0, 500), // Сохраняем первые 500 символов
        language: dto.language,
        score: result.score,
        summary: result.summary,
      });

      return { success: true, data: result };
    } catch (error) {
      if (error.message?.includes('insufficient_quota')) {
        throw new HttpException({
          success: false,
          error: 'OpenAI API quota exceeded. Please check your billing.',
        }, HttpStatus.PAYMENT_REQUIRED);
      }
      if (error.message?.includes('invalid_api_key')) {
        throw new HttpException({
          success: false,
          error: 'Invalid OpenAI API key.',
        }, HttpStatus.UNAUTHORIZED);
      }
      throw new HttpException({
        success: false,
        error: error.message || 'Review failed',
      }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('languages')
  getSupportedLanguages() {
    return { success: true, data: this.reviewService.getSupportedLanguages() };
  }

  @Get('health')
  healthCheck() {
    return { success: true, status: 'healthy', timestamp: new Date().toISOString() };
  }

  @Get('history')
  getHistory(@Request() req) {
    return { success: true, data: this.historyService.getHistory(req.user.id) };
  }

  @Delete('history/:id')
  deleteFromHistory(@Request() req, @Param('id') id: string) {
    const deleted = this.historyService.deleteFromHistory(req.user.id, parseInt(id));
    if (!deleted) {
      throw new HttpException({ success: false, error: 'Not found' }, HttpStatus.NOT_FOUND);
    }
    return { success: true };
  }

  @Delete('history')
  clearHistory(@Request() req) {
    this.historyService.clearHistory(req.user.id);
    return { success: true };
  }

  @Post('chat')
  async chat(@Request() req, @Headers('x-openai-key') customApiKey: string, @Body() body: { messages: Array<{ role: string; content: string }> }) {
    try {
      const result = await this.reviewService.chat(body.messages, customApiKey);
      return { success: true, data: result };
    } catch (error) {
      throw new HttpException({
        success: false,
        error: error.message || 'Chat failed',
      }, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
