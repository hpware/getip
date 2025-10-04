console.log("Service running on port 3000");
Bun.serve({
  port: 3000,
  routes: {
    "/": async (request, server) => {
      const clientIP = server.requestIP;
      return new Response(JSON.stringify(clientIP));
    },
    "/*": new Response("404 Not Found", {
      status: 404,
      statusText: "404 Not Found",
    }),
  },
});
