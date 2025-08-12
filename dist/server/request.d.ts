declare class Request {
    method: string;
    url: string;
    headers: Record<string, string>;
    body: string;
    constructor(method: string, url: string, headers: Record<string, string>, body: string);
    static parse(requestString: string): Request;
    static isValidMethod(method: string): boolean;
    static isValidURL(url: string): boolean;
    static isHTTPRequest(requestString: string): boolean;
}
export default Request;
//# sourceMappingURL=request.d.ts.map