"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const meetingRoutes_1 = __importDefault(require("./routes/meetingRoutes"));
const taskRoutes_1 = __importDefault(require("./routes/taskRoutes"));
const insightRoutes_1 = __importDefault(require("./routes/insightRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
app.use('/meetings', meetingRoutes_1.default);
app.use('/tasks', taskRoutes_1.default);
app.use('/insights', insightRoutes_1.default);
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`API running on port ${port}`);
});
//# sourceMappingURL=index.js.map