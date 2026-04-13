import { toNextJsHandler } from "@waniwani/sdk/next-js";
import { wani } from "@/lib/waniwani";

export const dynamic = "force-dynamic";

export const { GET, POST } = toNextJsHandler(wani, {
  source: "playground",
  chat: {
    mcpServerUrl: process.env.MCP_SERVER_URL,
  },
});
