console.log("Service running on port 3000");
Bun.serve({
  port: 3000,
  routes: {
    "/": async (request: Request) => {
      const clientIP = {
        // Try various headers that might contain the client IP
        forwarded: request.headers.get("forwarded"),
        xForwardedFor: request.headers.get("x-forwarded-for"),
        xRealIP: request.headers.get("x-real-ip"),
        // The direct connection IP (useful when there's no proxy)
        remoteAddress:
          request.headers.get("x-real-ip") ||
          request.headers.get("x-forwarded-for")?.split(",")[0] ||
          "Direct connection - check server logs",
      };

      return new Response(JSON.stringify(""));
    },
    "/*": new Response("404 Not Found", {
      status: 404,
      statusText: "404 Not Found",
    }),
  },
});
