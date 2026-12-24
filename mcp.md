# MCP server

The Kaiterra MCP server lets AI assistants read your building air quality data directly. The assistant only sees what your Kaiterra account can see. Your existing roles and permissions apply to every request.

Kaiterra MCP is in beta. Tools and capabilities may change at any time, and behavior may vary between AI assistants.

## Connect your assistant

<div className="install-buttons">
  <a className="install-claude" href="https://claude.ai/directory/kaiterra" target="_blank" rel="noreferrer">Add to <strong>Claude</strong></a>
  <a className="install-chatgpt" href="https://chatgpt.com/plugins/plugin_asdk_app_6adca1d9ee5481919ec8e86f929f8554" target="_blank" rel="noreferrer">Add to <strong>ChatGPT</strong></a>
  <a className="install-cursor" href="cursor://anysphere.cursor-deeplink/mcp/install?name=kaiterra&config=eyJ1cmwiOiJodHRwczovL2FwcC5rYWl0ZXJyYS5jb20vYWkvbWNwIn0%3D">Add to <strong>Cursor</strong></a>
  <a className="install-vscode" href="vscode:mcp/install?%7B%22name%22%3A%22kaiterra%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.kaiterra.com%2Fai%2Fmcp%22%7D">Add to <strong>VS Code</strong></a>
</div>

Sign in with your Kaiterra account when the browser window opens.

## Server URL

```
https://app.kaiterra.com/ai/mcp
```

The server is hosted by Kaiterra and uses the Streamable HTTP transport. There is nothing to install or run yourself.

Most tools are read-only. Six tools write changes: creating and deleting alerts, updating and moving devices, and creating and updating spaces. These follow the same permissions as making those changes in the Kaiterra web app.

For step-by-step setup, other clients and troubleshooting, see [Connect your AI assistant to Kaiterra with MCP](https://support.kaiterra.com/connect-your-ai-assistant-to-kaiterra-with-mcp).
