import path from "node:path";
import { fileURLToPath } from "node:url";

const nextConfig = {
  outputFileTracingRoot: path.dirname(fileURLToPath(import.meta.url)),
  serverExternalPackages: ["pdf-parse", "bcrypt", "@prisma/client"],
};

export default nextConfig;
