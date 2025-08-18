import Link from 'next/link'

export default function GitHubMCPPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-12 h-12 mr-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <h1 className="text-5xl font-bold text-gray-900">
              GitHub MCP Server
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Integrate GitHub directly into Cursor IDE using Model Context Protocol (MCP) for seamless repository management, issue tracking, and code collaboration.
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

        {/* What is GitHub MCP Server */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What is GitHub MCP Server?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-4">
              The GitHub MCP Server is an official Model Context Protocol server that enables AI assistants to interact with GitHub repositories, issues, pull requests, and more. It provides a standardized way for AI tools like Cursor IDE to access and manage GitHub resources.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Key Benefits</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Direct repository access from Cursor</li>
                  <li>• AI-powered issue creation and management</li>
                  <li>• Automated pull request reviews</li>
                  <li>• Code search and analysis</li>
                  <li>• Workflow automation</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Use Cases</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Create issues from code comments</li>
                  <li>• Generate PR descriptions</li>
                  <li>• Search code across repositories</li>
                  <li>• Manage project workflows</li>
                  <li>• Automated code reviews</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Integrate GitHub MCP Server with Cursor</h2>
          
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Step 1: Generate GitHub Personal Access Token</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Create a GitHub Personal Access Token with the necessary permissions:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-600 ml-4">
                  <li>Go to <a href="https://github.com/settings/tokens" className="text-blue-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">GitHub Settings → Tokens</a></li>
                  <li>Click "Generate new token (classic)"</li>
                  <li>Select the following scopes:
                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                      <li><code className="bg-gray-100 px-1 rounded">repo</code> - Full control of private repositories</li>
                      <li><code className="bg-gray-100 px-1 rounded">workflow</code> - Update GitHub Action workflows</li>
                      <li><code className="bg-gray-100 px-1 rounded">read:org</code> - Read organization data</li>
                      <li><code className="bg-gray-100 px-1 rounded">read:user</code> - Read user profile data</li>
                    </ul>
                  </li>
                  <li>Copy the generated token (you won't see it again!)</li>
                </ol>
              </div>
            </div>

            {/* Step 2 */}
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Step 2: Configure Environment Variables</h3>
              <div className="space-y-4">
                <p className="text-gray-600">
                  Add your GitHub token to your environment variables:
                </p>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                  <pre><code># Create or edit .env.local file
GITHUB_PERSONAL_ACCESS_TOKEN=your_github_token_here</code></pre>
                </div>
                <p className="text-sm text-gray-500">
                  Replace <code className="bg-gray-100 px-1 rounded">your_github_token_here</code> with your actual GitHub Personal Access Token.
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
    "GitHub": {
      "command": "docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server",
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "\${GITHUB_PERSONAL_ACCESS_TOKEN}"
      },
      "args": []
    }
  }
}`}</code></pre>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important Notes:</h4>
                  <ul className="text-yellow-700 space-y-1 text-sm">
                    <li>• Make sure Docker is installed and running</li>
                    <li>• The server uses the official GitHub MCP Server Docker image</li>
                    <li>• Restart Cursor after making changes to the MCP configuration</li>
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
                  <li>Test by asking the AI to "list my GitHub repositories"</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Features and Capabilities */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">GitHub MCP Server Features</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Repository Management */}
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Repository Management</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• List repositories</li>
                <li>• Create new repositories</li>
                <li>• Clone repositories</li>
                <li>• Manage repository settings</li>
              </ul>
            </div>

            {/* Issue Tracking */}
            <div className="bg-green-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Issue Tracking</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Create and update issues</li>
                <li>• Add comments and labels</li>
                <li>• Assign issues to team members</li>
                <li>• Link issues to PRs</li>
              </ul>
            </div>

            {/* Pull Requests */}
            <div className="bg-purple-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pull Requests</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Create and review PRs</li>
                <li>• Add review comments</li>
                <li>• Merge pull requests</li>
                <li>• Check PR status</li>
              </ul>
            </div>

            {/* Code Search */}
            <div className="bg-orange-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Code Search</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Search across repositories</li>
                <li>• Find specific code patterns</li>
                <li>• Search by file type</li>
                <li>• Advanced search filters</li>
              </ul>
            </div>

            {/* Workflows */}
            <div className="bg-red-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Workflows</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Manage GitHub Actions</li>
                <li>• Trigger workflow runs</li>
                <li>• View workflow logs</li>
                <li>• Monitor build status</li>
              </ul>
            </div>

            {/* Notifications */}
            <div className="bg-indigo-50 rounded-lg p-6">
              <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.19 4.19A2 2 0 004 6v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 01-2-2V6a2 2 0 012-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Notifications</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• View notifications</li>
                <li>• Mark as read/done</li>
                <li>• Filter notifications</li>
                <li>• Manage subscriptions</li>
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
              <h3 className="text-xl font-semibold text-gray-900">Repository Commands</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"List my GitHub repositories"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Create a new repository called 'my-project'"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Clone the repository 'username/repo-name'"</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Issue & PR Commands</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Create an issue in repo 'username/repo'"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Review pull request #123"</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-1">Command:</p>
                  <p className="font-mono text-sm">"Search for 'function' in my repositories"</p>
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
                <li>Verify your GitHub token has the correct permissions</li>
                <li>Check that the token is properly set in your environment variables</li>
                <li>Ensure the token hasn't expired</li>
                <li>Try regenerating the token if needed</li>
              </ul>
            </div>

            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Docker Issues</h3>
              <p className="text-gray-600 mb-3">
                If Docker-related errors occur:
              </p>
              <ul className="list-disc list-inside space-y-1 text-gray-600 ml-4">
                <li>Ensure Docker is installed and running</li>
                <li>Check that you have permission to run Docker commands</li>
                <li>Verify your internet connection for pulling the Docker image</li>
                <li>Try running <code className="bg-gray-100 px-1 rounded">docker pull ghcr.io/github/github-mcp-server</code></li>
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
                <li>Test the Docker command manually in terminal</li>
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
                  <a href="https://github.com/github/github-mcp-server" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    GitHub MCP Server Repository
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
              <h3 className="text-xl font-semibold mb-4">GitHub Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://docs.github.com/en/rest" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    GitHub REST API Documentation
                  </a>
                </li>
                <li>
                  <a href="https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    Creating Personal Access Tokens
                  </a>
                </li>
                <li>
                  <a href="https://docs.github.com/en/actions" className="text-blue-200 hover:text-white underline" target="_blank" rel="noopener noreferrer">
                    GitHub Actions Documentation
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>
            Ready to supercharge your development workflow with GitHub MCP Server integration!
          </p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link href="/" className="text-blue-500 hover:text-blue-600">
              Back to Home
            </Link>
            <a href="https://github.com/github/github-mcp-server" className="text-blue-500 hover:text-blue-600" target="_blank" rel="noopener noreferrer">
              GitHub MCP Server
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
