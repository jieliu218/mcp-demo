import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            MCP Demo Project
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive demonstration of Cursor IDE, Model Context Protocol (MCP), 
            and Rules-based development using GitHub and Linear as examples.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Cursor IDE */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Cursor IDE</h3>
            <p className="text-gray-600 mb-4">
              Advanced AI-powered code editor with intelligent assistance and MCP integration.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• AI-powered code completion</li>
              <li>• MCP server integration</li>
              <li>• Rules-based development</li>
              <li>• Intelligent refactoring</li>
            </ul>
          </div>

          {/* MCP */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Model Context Protocol</h3>
            <p className="text-gray-600 mb-4">
              Connect AI assistants to external tools and APIs through standardized protocols.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• GitHub integration</li>
              <li>• Linear project management</li>
              <li>• Custom MCP servers</li>
              <li>• Secure token management</li>
            </ul>
          </div>

          {/* Rules */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Rules-based Development</h3>
            <p className="text-gray-600 mb-4">
              Customize AI behavior and enforce project-specific guidelines and patterns.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Custom AI behavior patterns</li>
              <li>• Code quality enforcement</li>
              <li>• Project-specific guidelines</li>
              <li>• Workflow automation</li>
            </ul>
          </div>
        </div>

        {/* MCP Demonstrations */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">MCP Server Demonstrations</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* GitHub MCP */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <Link href="/github-mcp" className="hover:text-blue-600 transition-colors">
                  GitHub MCP Server
                </Link>
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Repository management
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Issue creation and tracking
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Pull request reviews
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Code search and analysis
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Workflow automation
                </div>
              </div>
            </div>

            {/* Linear MCP */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
                </svg>
                <Link href="/linear-mcp" className="hover:text-blue-600 transition-colors">
                  Linear MCP Server
                </Link>
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Project management
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Issue tracking
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Team collaboration
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Sprint planning
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Progress monitoring
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">Getting Started</h2>
          <p className="text-blue-100 mb-6">
            Ready to explore MCP capabilities? Set up your environment variables and start experimenting!
          </p>
          <div className="space-y-4">
            <div className="bg-white/10 rounded-lg p-4">
              <h4 className="font-semibold mb-2">1. Configure Environment Variables</h4>
              <code className="text-sm bg-white/20 px-2 py-1 rounded">
                cp env.example .env.local
              </code>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <h4 className="font-semibold mb-2">2. Install Dependencies</h4>
              <code className="text-sm bg-white/20 px-2 py-1 rounded">
                npm install
              </code>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <h4 className="font-semibold mb-2">3. Start Development Server</h4>
              <code className="text-sm bg-white/20 px-2 py-1 rounded">
                npm run dev
              </code>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>
            This project demonstrates the power of MCP and Cursor IDE for modern development workflows.
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link href="https://cursor.sh/docs" className="text-blue-500 hover:text-blue-600">
              Cursor Docs
            </Link>
            <Link href="https://modelcontextprotocol.io/" className="text-blue-500 hover:text-blue-600">
              MCP Documentation
            </Link>
            <Link href="https://github.com/github/github-mcp-server" className="text-blue-500 hover:text-blue-600">
              GitHub MCP Server
            </Link>
            <Link href="https://github.com/modelcontextprotocol/server-linear" className="text-blue-500 hover:text-blue-600">
              Linear MCP Server
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
