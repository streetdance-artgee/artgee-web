import type { NextConfig } from "next";

// GitHub Pages 미리보기 주소(예: 사용자명.github.io/저장소명)에서 볼 때만 NEXT_PUBLIC_BASE_PATH를 지정한다.
// artgee.kr 도메인에 연결한 뒤에는 비워 둔다.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
