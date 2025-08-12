import { Socket } from "net";

class Response {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
  socket: Socket;

  constructor(
    socket: Socket,
    statusCode?: number,
    body?: string,
    headers?: Record<string, string>
  ) {
    this.socket = socket;
    if (statusCode) this.statusCode = statusCode;
    else this.statusCode = 200; // Default to 200 OK
    this.body = body || "";
    // If headers are not provided, initialize with default headers
    // Otherwise, use the provided headers
    if (headers) {
      this.headers = headers;
    } else {
      this.headers = this.getDefaultHeaders();
    }
  }

  private toString(
    statusCode: number,
    resBody: string,
    headers: Record<string, string>
  ): string {
    const headerLines = Object.entries(headers)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\r\n");

    // Construct the response string
    const statusCodeName = this.getCodeName(statusCode);
    return `HTTP/1.1 ${statusCode} ${statusCodeName}\r\n${headerLines}\r\n\r\n${resBody}`;
  }

  status(code: number): Response {
    this.statusCode = code;
    return this;
  }

  private getDefaultHeaders(): Record<string, string> {
    return {
      Date: new Date().toUTCString(),
      "Content-Type": "text/plain",
    };
  }

  send(resBody: string): void {
    const headers = {
      "Content-Length": Buffer.byteLength(resBody).toString(),
      ...this.getDefaultHeaders(),
    };
    this.socket.write(this.toString(this.statusCode, resBody, headers));
    this.socket.end();
  }

  private getCodeName(code: number): string {
    const statusNames: Record<number, string> = {
      200: "OK",
      201: "Created",
      400: "Bad Request",
      401: "Unauthorized",
      403: "Forbidden",
      404: "Not Found",
      500: "Internal Server Error",
    };
    return statusNames[code] || "Unknown Status";
  }
}

export default Response;
