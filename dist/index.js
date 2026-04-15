"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
const port = Number(process.env.PORT) || 3000;
app.get("/", (_req, res) => {
    res.json({ status: "ok" });
});
app.post("/webhook", (req, res) => {
    const body = req.body;
    res.json({
        response: {
            text: "Навык работает",
            end_session: false
        },
        session: {
            session_id: body.session?.session_id,
            message_id: body.session?.message_id,
            user_id: body.session?.user_id
        },
        version: body.version ?? "1.0"
    });
});
app.listen(port, "0.0.0.0", () => {
    console.log(`Server started on port ${port}`);
});
