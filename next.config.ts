import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  // O selo do modo de desenvolvimento cobriria o botão Iniciar.
  devIndicators: false,
  // Fixa a raiz: evita que o Next procure lockfiles em pastas acima do projeto.
  turbopack: { root: __dirname },
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
};

export default nextConfig;
