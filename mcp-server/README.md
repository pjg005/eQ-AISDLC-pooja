# MCP Server

This is a basic Model Context Protocol (MCP) server built with Express.js.

## Setup

1. Install dependencies:
   ```sh
   cd mcp-server
   npm install
   ```
2. Start the server:
   ```sh
   npm start
   ```
3. The server will run at http://localhost:3000

## Endpoints

- `POST /mcp` — Example endpoint for MCP requests. Returns a JSON response with the received body.
- `GET /` — Health check endpoint.

You can extend this server to implement full MCP logic as needed.
