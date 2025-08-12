"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const net = __importStar(require("net"));
const request_1 = __importDefault(require("./request"));
const response_1 = __importDefault(require("./response"));
const server = net.createServer((socket) => {
    console.log("Client connected");
    socket.on("data", (data) => {
        //check if the data is a valid HTTP request
        const requestString = data.toString();
        if (!request_1.default.isHTTPRequest(requestString)) {
            const response = new response_1.default(socket);
            response.status(400).send("Invalid HTTP request");
            return;
        }
        const request = request_1.default.parse(requestString);
        console.log("User Agent:", request.headers["user-agent"]);
        const response = new response_1.default(socket);
        response.status(400).send("niga, its an error!");
    });
    socket.on("end", () => {
        console.log("Client disconnected");
    });
    socket.on("error", (err) => {
        console.error("Socket error:", err);
    });
});
exports.default = server;
//# sourceMappingURL=server.js.map