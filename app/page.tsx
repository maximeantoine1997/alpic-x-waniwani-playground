import { SkiLandingPage } from "./ski-landing";

export default function Page() {
  if (!process.env.WANIWANI_API_KEY) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-white dark:bg-[#2a2a2a] border border-gray-200 dark:border-[#3a3a3a] rounded-xl p-8 max-w-sm w-full text-center text-gray-900 dark:text-white">
          <h2 className="text-lg font-semibold mb-2">API Key Missing</h2>
          <p className="text-sm text-gray-500 dark:text-[#888] leading-relaxed">
            Set{" "}
            <code className="bg-gray-100 dark:bg-[#1a1a1a] px-1.5 py-0.5 rounded text-gray-700 dark:text-[#ccc]">
              WANIWANI_API_KEY
            </code>{" "}
            and{" "}
            <code className="bg-gray-100 dark:bg-[#1a1a1a] px-1.5 py-0.5 rounded text-gray-700 dark:text-[#ccc]">
              MCP_SERVER_URL
            </code>{" "}
            in your{" "}
            <code className="bg-gray-100 dark:bg-[#1a1a1a] px-1.5 py-0.5 rounded text-gray-700 dark:text-[#ccc]">
              .env
            </code>{" "}
            file.
          </p>
        </div>
      </div>
    );
  }

  return <SkiLandingPage />;
}
