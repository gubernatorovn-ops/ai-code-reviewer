# 🤖 AI Code Reviewer

AI-powered code review tool using GPT-4. Get instant feedback on security vulnerabilities, performance issues, and code quality.

![AI Code Reviewer Demo](https://via.placeholder.com/800x400/0d1117/58a6ff?text=AI+Code+Reviewer+Demo)

## ✨ Features

- **🔒 Security Analysis** - Detect vulnerabilities, SQL injection, XSS, and more
- **⚡ Performance Review** - Identify bottlenecks and optimization opportunities  
- **✨ Code Quality** - Best practices, readability, and maintainability suggestions
- **📝 Auto-Refactoring** - Get improved code suggestions automatically
- **🌐 Multi-Language** - JavaScript, TypeScript, Python, Ruby, Go, Rust, Java, C#, PHP, SQL

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Docker
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-code-reviewer.git
cd ai-code-reviewer

# Create environment file
cp .env.example .env

# Add your OpenAI API key to .env
echo "OPENAI_API_KEY=sk-your-key-here" >> .env

# Run with Docker
docker-compose up -d

# Open http://localhost:3000
```

### Option 2: Local Development

```bash
# Clone and navigate
git clone https://github.com/yourusername/ai-code-reviewer.git
cd ai-code-reviewer/backend

# Install dependencies
npm install

# Create environment file
cp ../.env.example .env
# Edit .env and add your OPENAI_API_KEY

# Start development server
npm run start:dev

# Open http://localhost:3000
```

## 📖 API Documentation

### Review Code

```http
POST /api/review
Content-Type: application/json

{
  "code": "function example() { eval(userInput); }",
  "language": "javascript"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "score": 3,
    "summary": "Critical security vulnerability detected.",
    "security_issues": [
      {
        "severity": "high",
        "description": "Use of eval() with user input allows arbitrary code execution",
        "line": 1,
        "suggestion": "Use JSON.parse() or a safe alternative instead of eval()"
      }
    ],
    "performance_issues": [],
    "code_quality": [],
    "suggestions": [
      "Never use eval() with untrusted input",
      "Consider using a sandboxed execution environment if dynamic code execution is required"
    ],
    "refactored_code": "function example(userInput) {\n  try {\n    return JSON.parse(userInput);\n  } catch (e) {\n    throw new Error('Invalid input');\n  }\n}",
    "model": "gpt-4o-mini",
    "tokens_used": 450,
    "reviewed_at": "2024-12-18T10:30:00Z"
  }
}
```

### Get Supported Languages

```http
GET /api/review/languages
```

### Health Check

```http
GET /api/review/health
```

## 🛠️ Tech Stack

- **Backend:** NestJS, TypeScript
- **AI:** OpenAI GPT-4o-mini
- **Frontend:** Vanilla JS, CSS (no frameworks)
- **Containerization:** Docker, Docker Compose

## 📁 Project Structure

```
ai-code-reviewer/
├── backend/
│   ├── src/
│   │   ├── main.ts              # Application entry point
│   │   ├── app.module.ts        # Root module
│   │   ├── openai/              # OpenAI integration
│   │   │   ├── openai.module.ts
│   │   │   └── openai.service.ts
│   │   └── review/              # Review API
│   │       ├── review.module.ts
│   │       ├── review.controller.ts
│   │       ├── review.service.ts
│   │       └── review.dto.ts
│   ├── Dockerfile
│   ├── Dockerfile.dev
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── docker-compose.yml
├── .env.example
└── README.md
```

## ⚙️ Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key | Required |
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |

## 💰 Cost Estimation

Using GPT-4o-mini:
- ~$0.001-0.003 per code review
- ~1000 reviews for $1-3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this project for any purpose.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for GPT-4
- [NestJS](https://nestjs.com/) for the excellent framework

---

**Built with ❤️ for developers who care about code quality**
