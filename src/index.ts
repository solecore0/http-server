import server from "./server/server";

server.listen(8080, () => {
  console.log("Server is listening on port 8080");
});
server.on("error", (err: any) => {
  console.error("Server error:", err);
});
server.on("close", () => {
  console.log("Server closed");
});
