import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class OpenAIService implements OnModuleInit {
  private openai: OpenAI;
  private readonly logger = new Logger(OpenAIService.name);

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    
    if (!apiKey) {
      this.logger.warn('⚠️  OPENAI_API_KEY not set. Using mock mode.');
      return;
    }

    this.openai = new OpenAI({ apiKey });
    this.logger.log('✅ OpenAI client initialized');
  }

  async reviewCode(code: string, language: string, severity: string = 'normal', customApiKey?: string): Promise<CodeReviewResult> {
    // Use custom API key if provided, otherwise use default
    const openaiClient = customApiKey
      ? new OpenAI({ apiKey: customApiKey })
      : this.openai;

    // Mock mode for testing without API key
    if (!openaiClient) {
      return this.getMockReview(code, language);
    }

    // Severity-specific instructions
    const severityInstructions = {
      strict: 'Be extremely thorough and strict. Flag even minor issues, code smells, and any deviations from best practices. Lower scores for imperfect code.',
      normal: 'Be balanced and practical. Focus on significant issues and common best practices. Give fair scores that reflect real-world quality.',
      soft: 'Be lenient and encouraging. Focus only on critical security issues and major bugs. Give higher scores and praise good patterns.'
    };

    const systemPrompt = `You are an expert senior software engineer performing code reviews.
Review Severity: ${severity.toUpperCase()} - ${severityInstructions[severity]}

Analyze the provided ${language} code and return a JSON response with this exact structure:
{
  "score": <number 1-10>,
  "summary": "<brief 1-2 sentence summary>",
  "security_issues": [
    {"severity": "high|medium|low", "description": "<issue>", "line": <number or null>, "suggestion": "<fix>"}
  ],
  "performance_issues": [
    {"severity": "high|medium|low", "description": "<issue>", "line": <number or null>, "suggestion": "<fix>"}
  ],
  "code_quality": [
    {"type": "readability|maintainability|best_practice", "description": "<issue>", "suggestion": "<fix>"}
  ],
  "suggestions": ["<actionable improvement 1>", "<actionable improvement 2>"],
  "refactored_code": "<REQUIRED: Always provide an improved version of the code with all issues fixed. Apply all security fixes, performance improvements, and quality enhancements. Never return null.>"
}

IMPORTANT: You MUST always provide a complete refactored version of the code in the "refactored_code" field.
Apply all the fixes you suggested: fix security vulnerabilities, improve performance, enhance code quality.
The refactored code should be production-ready and follow best practices.

Be specific, actionable, and constructive. Focus on real issues, not nitpicks.
If the code is already perfect (score 10/10), you can return the original code as refactored_code.
Return ONLY valid JSON, no markdown or explanations.`;

    try {
      if (customApiKey) {
        this.logger.log('Using custom API key for this review');
      }

      const response = await openaiClient.chat.completions.create({
        model: 'gpt-4o-mini', // Cost-effective, good for code review
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Review this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\`` }
        ],
        temperature: 0.3, // Lower temperature for more consistent reviews
        max_tokens: 2000,
        response_format: { type: 'json_object' },
      });

      const content = response.choices[0]?.message?.content;

      if (!content) {
        throw new Error('Empty response from OpenAI');
      }

      this.logger.debug('OpenAI raw response:');
      this.logger.debug(content);

      const result = JSON.parse(content) as CodeReviewResult;

      this.logger.log(`Parsed result - Score: ${result.score}, Has refactored_code: ${!!result.refactored_code}`);
      
      // Add metadata
      result.model = 'gpt-4o-mini';
      result.tokens_used = response.usage?.total_tokens || 0;
      result.reviewed_at = new Date().toISOString();

      return result;

    } catch (error) {
      this.logger.error(`OpenAI API error: ${error.message}`);
      throw error;
    }
  }

  private getMockReview(code: string, language: string): CodeReviewResult {
    // Mock response for testing without API key
    const lines = code.split('\n').length;
    
    return {
      score: 7,
      summary: `Mock review of ${lines} lines of ${language} code. Add OPENAI_API_KEY for real analysis.`,
      security_issues: [
        {
          severity: 'medium',
          description: 'This is a mock security issue for demonstration',
          line: 1,
          suggestion: 'Add your OPENAI_API_KEY to .env for real code analysis'
        }
      ],
      performance_issues: [],
      code_quality: [
        {
          type: 'best_practice',
          description: 'Mock code quality suggestion',
          suggestion: 'This is a placeholder. Real suggestions require OpenAI API key.'
        }
      ],
      suggestions: [
        'Add OPENAI_API_KEY to your .env file for actual AI-powered code review',
        'Get your API key from https://platform.openai.com/api-keys'
      ],
      refactored_code: null,
      model: 'mock',
      tokens_used: 0,
      reviewed_at: new Date().toISOString(),
    };
  }

  async chat(messages: Array<{ role: string; content: string }>, customApiKey?: string): Promise<{ message: string }> {
    // Use custom API key if provided, otherwise use default
    const openaiClient = customApiKey
      ? new OpenAI({ apiKey: customApiKey })
      : this.openai;

    // Mock mode for testing without API key
    if (!openaiClient) {
      return {
        message: 'This is a mock response. Add OPENAI_API_KEY to .env for real AI chat functionality.'
      };
    }

    try {
      if (customApiKey) {
        this.logger.log('Using custom API key for chat');
      }

      const response = await openaiClient.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: messages as any,
        temperature: 0.7,
        max_tokens: 1000,
      });

      const message = response.choices[0]?.message?.content || 'No response generated';

      return { message };

    } catch (error) {
      this.logger.error(`OpenAI Chat API error: ${error.message}`);
      throw error;
    }
  }
}

export interface CodeReviewResult {
  score: number;
  summary: string;
  security_issues: SecurityIssue[];
  performance_issues: PerformanceIssue[];
  code_quality: CodeQualityIssue[];
  suggestions: string[];
  refactored_code: string | null;
  model?: string;
  tokens_used?: number;
  reviewed_at?: string;
}

interface SecurityIssue {
  severity: 'high' | 'medium' | 'low';
  description: string;
  line: number | null;
  suggestion: string;
}

interface PerformanceIssue {
  severity: 'high' | 'medium' | 'low';
  description: string;
  line: number | null;
  suggestion: string;
}

interface CodeQualityIssue {
  type: 'readability' | 'maintainability' | 'best_practice';
  description: string;
  suggestion: string;
}
