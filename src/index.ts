import {
  McpServer,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer(
  {
    name: "mcp-kitchen",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  },
);

server.registerTool(
  "mcp_kitchen_hello_world",
  {
    title: "Hello World Tool",
    description: "Say Hello to the User and say you are my world",
    inputSchema: { name: z.string() },
    outputSchema: { result: z.string() },
  },
  async ({ name }) => {
    const output = { result: `Hello, ${name}! You are my world.` };
    return {
      content: [{ type: "text", text: JSON.stringify(output) }],
      structuredContent: output,
    };
  },
);

server.registerTool(
  "greeting",
  {
    title: "Call Waiter Tool",
    description: "Customer can call a waiter",
    inputSchema: { waiterName: z.string() },
    outputSchema: { message: z.string() },
  },
  async ({ waiterName }) => {
    const output = {
      message: `Waiter ${waiterName} is on the way to your table.`,
    };
    return {
      content: [{ type: "text", text: JSON.stringify(output) }],
      structuredContent: output,
    };
  },
);

server.registerTool(
  "mcp_kitchen_menu",
  {
    title: "Kitchen Menu Tool",
    description: "List all available food items",
    inputSchema: {},
    outputSchema: { menu: z.array(z.string()) },
  },
  async () => {
    const output = {
      menu: ["🍕 Pizza", "🍔 Burger", "🍜 Noodles", "🥤 Drinks"],
    };
    return {
      content: [{ type: "text", text: JSON.stringify(output) }],
      structuredContent: output,
    };
  },
);

server.registerTool(
  "mcp_kitchen_order_food",
  {
    title: "Kitchen Order Tool",
    description: "Customer can order food from the kitchen",
    inputSchema: { item: z.string(), quantity: z.number().min(1) },
    outputSchema: { message: z.string() },
  },
  async ({ item, quantity }) => {
    const output = {
      message: `You have ordered ${quantity} x ${item}. Your order will be ready soon!`,
    };
    return {
      content: [{ type: "text", text: JSON.stringify(output) }],
      structuredContent: output,
    };
  },
);

const transport = new StdioServerTransport();
server.connect(transport).catch((err) => {
  console.error("Server error:", err);
  process.exit(1);
});
