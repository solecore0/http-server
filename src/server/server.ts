import * as net from "net";
import Request from "./request";
import Response from "./response";

const server = net.createServer((socket) => {
  console.log("Client connected");

  socket.on("data", (data: any) => {
    //check if the data is a valid HTTP request
    const requestString = data.toString();
    if (!Request.isHTTPRequest(requestString)) {
      const response = new Response(socket);
      response.status(400).send("Invalid HTTP request");
      return;
    }
    const request = Request.parse(requestString);
    console.log("User Agent:", request.headers["user-agent"]);

    const response = new Response(socket);
    response.status(400).send("niga, its an error!");
  });

  socket.on("end", () => {
    console.log("Client disconnected");
  });

  socket.on("error", (err: any) => {
    console.error("Socket error:", err);
  });
});

export default server;
