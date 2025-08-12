"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Response {
    statusCode;
    headers;
    body;
    socket;
    constructor(socket, statusCode, body, headers) {
        this.socket = socket;
        if (statusCode)
            this.statusCode = statusCode;
        else
            this.statusCode = 200; // Default to 200 OK
        this.body = body || "";
        // If headers are not provided, initialize with default headers
        // Otherwise, use the provided headers
        if (headers) {
            this.headers = headers;
        }
        else {
            this.headers = this.getDefaultHeaders();
        }
    }
    toString(statusCode, resBody, headers) {
        const headerLines = Object.entries(headers)
            .map(([key, value]) => `${key}: ${value}`)
            .join("\r\n");
        // Construct the response string
        const statusCodeName = this.getCodeName(statusCode);
        return `HTTP/1.1 ${statusCode} ${statusCodeName}\r\n${headerLines}\r\n\r\n${resBody}`;
    }
    status(code) {
        this.statusCode = code;
        return this;
    }
    getDefaultHeaders() {
        return {
            Date: new Date().toUTCString(),
            "Content-Type": "text/plain",
        };
    }
    send(resBody) {
        const headers = {
            "Content-Length": Buffer.byteLength(resBody).toString(),
            ...this.getDefaultHeaders(),
        };
        this.socket.write(this.toString(this.statusCode, resBody, headers));
        this.socket.end();
    }
    getCodeName(code) {
        const statusNames = {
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
exports.default = Response;
//# sourceMappingURL=response.js.map