"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = __importDefault(require("./server/server"));
server_1.default.listen(8080, () => {
    console.log("Server is listening on port 8080");
});
server_1.default.on("error", (err) => {
    console.error("Server error:", err);
});
server_1.default.on("close", () => {
    console.log("Server closed");
});
//# sourceMappingURL=index.js.map