import { Socket } from "net";
declare class Response {
    statusCode: number;
    headers: Record<string, string>;
    body: string;
    socket: Socket;
    constructor(socket: Socket, statusCode?: number, body?: string, headers?: Record<string, string>);
    private toString;
    status(code: number): Response;
    private getDefaultHeaders;
    send(resBody: string): void;
    private getCodeName;
}
export default Response;
//# sourceMappingURL=response.d.ts.map