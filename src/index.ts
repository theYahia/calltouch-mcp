#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { getCallsSchema, handleGetCalls } from "./tools/calls.js";
import { getStatisticsSchema, handleGetStatistics } from "./tools/statistics.js";

const server = new McpServer({
  name: "calltouch-mcp",
  version: "1.0.0",
});

server.tool(
  "get_calls",
  "Список звонков Calltouch: номер, источник, длительность, статус, UTM-метки.",
  getCallsSchema.shape,
  async (params) => ({
    content: [{ type: "text", text: await handleGetCalls(params) }],
  }),
);

server.tool(
  "get_statistics",
  "Статистика звонков по дням: всего, уникальных, целевых, пропущенных.",
  getStatisticsSchema.shape,
  async (params) => ({
    content: [{ type: "text", text: await handleGetStatistics(params) }],
  }),
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("[calltouch-mcp] Сервер запущен. 2 инструмента. Требуется CALLTOUCH_TOKEN.");
}

main().catch((error) => {
  console.error("[calltouch-mcp] Ошибка запуска:", error);
  process.exit(1);
});
