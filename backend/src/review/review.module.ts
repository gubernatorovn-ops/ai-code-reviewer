import { Module } from '@nestjs/common';
import { ReviewController } from './review.controller';
import { ReviewService } from './review.service';
import { HistoryService } from './history.service';

@Module({
  controllers: [ReviewController],
  providers: [ReviewService, HistoryService],
})
export class ReviewModule {}
