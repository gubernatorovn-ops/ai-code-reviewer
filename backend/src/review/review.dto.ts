import { IsString, IsNotEmpty, IsIn, MinLength, MaxLength, IsOptional } from 'class-validator';

export class ReviewCodeDto {
  @IsString()
  @IsNotEmpty({ message: 'Code is required' })
  @MinLength(10, { message: 'Code must be at least 10 characters' })
  @MaxLength(50000, { message: 'Code must not exceed 50000 characters' })
  code: string;

  @IsString()
  @IsIn([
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
  ], { message: 'Invalid programming language' })
  language: string;

  @IsString()
  @IsOptional()
  @IsIn(['normal', 'strict', 'soft'], { message: 'Invalid severity level' })
  severity?: string;
}

export class ReviewResponseDto {
  success: boolean;
  data?: {
    score: number;
    summary: string;
    security_issues: any[];
    performance_issues: any[];
    code_quality: any[];
    suggestions: string[];
    refactored_code: string | null;
    model?: string;
    tokens_used?: number;
    reviewed_at?: string;
  };
  error?: string;
}
