"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Request {
    method;
    url;
    headers;
    body;
    constructor(method, url, headers, body) {
        this.method = method;
        this.url = url;
        this.headers = headers;
        this.body = body;
    }
    static parse(requestString) {
        const lines = requestString.split("\r\n");
        const [method, url] = lines[0].split(" ");
        const headers = {};
        let body = "";
        let i = 1;
        while (i < lines.length && lines[i]) {
            const [key, value] = lines[i].split(": ");
            headers[key.toLowerCase()] = value;
            i++;
        }
        if (lines[i + 1]) {
            body = lines.slice(i + 1).join("\r\n");
        }
        return new Request(method, url, headers, body);
    }
    static isValidMethod(method) {
        return [
            "GET",
            "POST",
            "PUT",
            "DELETE",
            "PATCH",
            "HEAD",
            "OPTIONS",
        ].includes(method.toUpperCase());
    }
    static isValidURL(url) {
        const urlPattern = /^(\/[^\s]*)?$/; // Basic check for a path starting with '/'
        return urlPattern.test(url);
    }
    static isHTTPRequest(requestString) {
        const lines = requestString.split("\r\n");
        if (lines.length < 1)
            return false;
        const [method, url] = lines[0].split(" ");
        return (this.isValidMethod(method) &&
            this.isValidURL(url) && // Basic check for URL format
            lines.some((line) => line.includes(":")) // Check for headers
        );
    }
}
exports.default = Request;
//# sourceMappingURL=request.js.map