# MCP Demo Project

A comprehensive demonstration of **Cursor IDE**, **Model Context Protocol (MCP)**, and **Rules-based development** using GitHub and Linear as examples.

## 🎯 Project Purpose

This project serves as a practical demonstration of:

- **Cursor IDE** - Advanced AI-powered code editor
- **MCP (Model Context Protocol)** - Connecting AI assistants to external tools and APIs
- **Rules-based Development** - Using `.cursor/rules/` to guide AI behavior
- **GitHub Integration** - Managing repositories, issues, PRs via MCP
- **Linear Integration** - Project management and issue tracking via MCP

## 🚀 Features

### MCP Server Integrations
- **GitHub MCP Server** - Repository management, issue tracking, PR reviews
- **Linear MCP Server** - Project management, issue tracking, team collaboration
- **Custom Rules** - Tailored AI behavior for specific workflows

### Development Stack
- **Next.js 15.4.6** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern styling
- **ESLint** - Code quality and consistency

## 📁 Project Structure

```
mcp-demo/
├── .cursor/
│   ├── rules/
│   │   └── mcp-demo.mdc          # Cursor rules for this project
│   └── mcp.json                  # MCP server configurations
├── src/
│   └── app/                      # Next.js App Router
├── env.example                   # Environment variables template
└── README.md                     # This file
```

## 🛠️ Setup

### 1. Environment Variables
Copy `env.example` to `.env.local` and configure your tokens:

```bash
# GitHub Personal Access Token
GITHUB_PERSONAL_ACCESS_TOKEN=your_github_token_here

# Linear API Key (optional)
LINEAR_API_KEY=your_linear_api_key_here
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

## 🎮 MCP Demonstrations

### GitHub MCP Examples
- Repository management
- Issue creation and tracking
- Pull request reviews
- Code search and analysis
- Workflow automation

### Linear MCP Examples
- Project management
- Issue tracking
- Team collaboration
- Sprint planning
- Progress monitoring

### Rules-based Development
- Custom AI behavior patterns
- Project-specific guidelines
- Code quality enforcement
- Workflow automation

## 📚 Learning Resources

- [Cursor IDE Documentation](https://cursor.sh/docs)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [GitHub MCP Server](https://github.com/github/github-mcp-server)
- [Linear API Documentation](https://developers.linear.app/)

## 🤝 Contributing

This is a demonstration project. Feel free to:
- Experiment with different MCP servers
- Add new rules and workflows
- Explore different use cases
- Share your findings and improvements

## 📄 License

MIT License - feel free to use this as a template for your own MCP demonstrations!
