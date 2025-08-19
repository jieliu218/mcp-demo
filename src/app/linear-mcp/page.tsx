import Link from 'next/link'

export default function LinearMCPPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-12 h-12 mr-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
            </svg>
            <h1 className="text-5xl font-bold text-gray-900">
              Linear MCP Server
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Integrate Linear project management directly into Cursor IDE using Model Context Protocol (MCP) for seamless issue tracking, project management, and team collaboration.
          </p>
        </div>

        {/* Navigation */}
        <div className="mb-8">
          <Link href="/" className="text-blue-500 hover:text-blue-600 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* What is Linear MCP Server */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What is Linear MCP Server?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-4">
              The Linear MCP Server is a Model Context Protocol server that enables AI assistants to interact with Linear workspaces, issues, projects, and teams. It provides a standardized way for AI tools like Cursor IDE to access and manage Linear project management resources.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Key Benefits</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Direct Linear workspace access from Cursor</li>
                  <li>• AI-powered issue creation and management</li>
                  <li>• Automated project tracking and updates</li>
                  <li>• Team collaboration and sprint planning</li>
                  <li>• Workflow automation and progress monitoring</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Cases</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Create issues from code comments</li>
                  <li>• Generate project reports and summaries</li>
                  <li>• Track development progress</li>
                  <li>• Manage team workflows</li>
                  <li>• Automated sprint planning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Integrate Linear MCP Server with Cursor</h2>
          
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Step 1: Generate Linear API Key</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Create a Linear API key with the necessary permissions:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-600 ml-4">
                  <li>Go to <a href="https://linear.app/settings/api" className="text-blue-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">Linear Settings → API</a></li>
                  <li>Click "Create Key"</li>
                  <li>Give your key a descriptive name (e.g., "Cursor MCP Integration")</li>
                  <li>Select the following scopes:
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                      <li><code className="bg-gray-100 px-1 rounded">read</code> - Read access to issues, projects, and teams</li>
                      <li><code className="bg-gray-100 px-1 rounded">write</code> - Write access to create and update issues</li>
                    </ul>
                  </li>
                  <li>Copy the generated API key (you won't see it again!)</li>
                </ol>
              </div>
            </div>

            {/* Step 2 */}
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Step 2: Configure Environment Variables</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Add your Linear API key to your environment variables:
                </p>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                  <pre><code># Create or edit .env.local file
LINEAR_API_KEY=your_linear_api_key_here</code></pre>
                </div>
                <p className="text-sm text-gray-500">
                  Replace <code className="bg-gray-100 px-1 rounded">your_linear_api_key_here</code> with your actual Linear API key.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Step 3: Configure MCP Server in Cursor</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Create or update your <code className="bg-gray-100 px-1 rounded">.cursor/mcp.json</code> file:
                </p>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                  <pre><code>{`{
  "mcpServers": {
    "Linear": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-linear"],
      "env": {
        "LINEAR_API_KEY": "\${LINEAR_API_KEY}"
      }
    }
  }
}`}</code></pre>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important Notes:</h4>
                  <ul className="text-yellow-700 space-y-1 text-sm">
                    <li>• Make sure Node.js and npm are installed</li>
                    <li>• The server uses the official Linear MCP Server package</li>
                    <li>• Restart Cursor after making changes to the MCP configuration</li>
                    <li>• The server will be installed automatically via npx</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Step 4: Restart Cursor and Verify</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  After configuration, restart Cursor IDE to load the new MCP server:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-600 ml-4">
                  <li>Close Cursor IDE completely</li>
                  <li>Reopen Cursor IDE</li>
                  <li>Open the Command Palette (Cmd/Ctrl + Shift + P)</li>
                  <li>Type "MCP" to see available MCP commands</li>
                  <li>Test by asking the AI to "list my Linear issues"</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Features and Capabilities */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Linear MCP Server Features</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Issue Management */}
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Issue Management</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Create and update issues</li>
                <li>• Add comments and labels</li>
                <li>• Assign issues to team members</li>
                <li>• Track issue status and progress</li>
              </ul>
            </div>

            {/* Project Tracking */}
            <div className="bg-green-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Project Tracking</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Manage project milestones</li>
                <li>• Track project progress</li>
                <li>• Organize issues by projects</li>
                <li>• Generate project reports</li>
              </ul>
            </div>

            {/* Team Collaboration */}
            <div className="bg-purple-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Collaboration</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Manage team members</li>
                <li>• Assign work to team members</li>
                <li>• Track team workload</li>
                <li>• Monitor team performance</li>
              </ul>
            </div>

            {/* Sprint Planning */}
            <div className="bg-orange-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sprint Planning</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Create and manage cycles</li>
                <li>• Plan sprint backlogs</li>
                <li>• Track sprint progress</li>
                <li>• Generate sprint reports</li>
              </ul>
            </div>

            {/* Progress Monitoring */}
            <div className="bg-red-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Progress Monitoring</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Track velocity and burndown</li>
                <li>• Monitor issue completion rates</li>
                <li>• Generate progress reports</li>
                <li>• Analyze team performance</li>
              </ul>
            </div>

            {/* Workflow Automation */}
            <div className="bg-indigo-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Workflow Automation</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Automate issue transitions</li>
                <li>• Set up custom workflows</li>
                <li>• Create automated reports</li>
                <li>• Streamline team processes</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Example Commands */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Example Commands</h2>
          <p className="text-gray-600 mb-6">
            Once configured, you can use these commands with the AI assistant in Cursor:
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Issue Commands</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"List my assigned Linear issues"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Create a new Linear issue for bug fix"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Update issue status to 'In Progress'"</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Project & Team Commands</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Show current sprint progress"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"List all projects in my workspace"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Generate a team velocity report"</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Troubleshooting</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-red-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Authentication Issues</h3>
              <p className="text-gray-600 mb-3">
                If you encounter authentication errors:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Verify your Linear API key has the correct permissions</li>
                <li>Check that the API key is properly set in your environment variables</li>
                <li>Ensure the API key hasn't been revoked</li>
                <li>Try regenerating the API key if needed</li>
              </ul>
            </div>

            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Package Installation Issues</h3>
              <p className="text-gray-600 mb-3">
                If package installation errors occur:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Ensure Node.js and npm are installed and up to date</li>
                <li>Check your internet connection for downloading packages</li>
                <li>Verify you have permission to install npm packages</li>
                <li>Try running <code className="bg-gray-100 px-1 rounded">npm install -g @modelcontextprotocol/server-linear</code></li>
              </ul>
            </div>

            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">MCP Server Not Loading</h3>
              <p className="text-gray-600 mb-3">
                If the MCP server doesn't appear to be working:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Restart Cursor IDE completely</li>
                <li>Check the Cursor logs for MCP-related errors</li>
                <li>Verify your <code className="bg-gray-100 px-1 rounded">.cursor/mcp.json</code> syntax</li>
                <li>Test the npx command manually in terminal</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">Additional Resources</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Official Documentation</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://github.com/modelcontextprotocol/server-linear" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Linear MCP Server Repository
                  </a>
                </li>
                <li>
                  <a href="https://modelcontextprotocol.io/" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Model Context Protocol Documentation
                  </a>
                </li>
                <li>
                  <a href="https://cursor.sh/docs" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Cursor IDE Documentation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Linear Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://developers.linear.app/" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Linear API Documentation
                  </a>
                </li>
                <li>
                  <a href="https://linear.app/settings/api" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Linear API Key Management
                  </a>
                </li>
                <li>
                  <a href="https://linear.app/help" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Linear Help Center
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>
            Ready to supercharge your project management workflow with Linear MCP Server integration!
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link href="/" className="text-blue-500 hover:text-blue-600">
              Back to Home
            </Link>
            <a href="https://github.com/modelcontextprotocol/server-linear" className="text-blue-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">
              Linear MCP Server
            </a>
            <a href="https://cursor.sh/docs" className="text-blue-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">
              Cursor Docs
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
