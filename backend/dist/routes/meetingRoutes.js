"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const meetingRouter = (0, express_1.Router)();
meetingRouter.get('/', (_req, res) => {
    res.json({ data: [], message: 'List of meetings coming soon' });
});
meetingRouter.post('/suggest', (_req, res) => {
    res.json({ slots: [], message: 'Scheduler logic pending' });
});
exports.default = meetingRouter;
//# sourceMappingURL=meetingRoutes.js.map