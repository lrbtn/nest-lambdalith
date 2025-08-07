const esbuild = require("esbuild");

esbuild.build({
  entryPoints: ["src/lambda.ts"],
  bundle: true,
  outfile: "dist/lambda.js",
  platform: "node",
  target: "node18",
  external: [
    "aws-sdk",
    "@nestjs/microservices",
    "@nestjs/microservices/microservices-module",
    "@nestjs/websockets",
    "@nestjs/websockets/socket-module",
    "@nestjs/platform-socket.io",
    "@nestjs/platform-ws",
    "class-transformer",
    "class-validator",
  ],
  format: "cjs",
  sourcemap: false,
  minify: true,
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  logLevel: "error",
}).catch((error) => {
  console.error("Build failed:", error);
  process.exit(1);
});
