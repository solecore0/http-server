class Request {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
  constructor(
    method: string,
    url: string,
    headers: Record<string, string>,
    body: string
  ) {
    this.method = method;
    this.url = url;
    this.headers = headers;
    this.body = body;
  }

  static parse(requestString: string): Request {
    const lines = requestString.split("\r\n");
    const [method, url] = lines[0].split(" ");
    const headers: Record<string, string> = {};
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

  static isValidMethod(method: string): boolean {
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

  static isValidURL(url: string): boolean {
    const urlPattern = /^(\/[^\s]*)?$/; // Basic check for a path starting with '/'
    return urlPattern.test(url);
  }

  static isHTTPRequest(requestString: string): boolean {
    const lines = requestString.split("\r\n");
    if (lines.length < 1) return false;
    const [method, url] = lines[0].split(" ");
    return (
      this.isValidMethod(method) &&
      this.isValidURL(url) && // Basic check for URL format
      lines.some((line) => line.includes(":")) // Check for headers
    );
  }
}

export default Request;
