"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const taskRouter = (0, express_1.Router)();
taskRouter.get('/', (_req, res) => {
    res.json({ tasks: [], message: 'Task list placeholder' });
});
taskRouter.post('/auto-assign', (_req, res) => {
    res.json({ assigned: [], message: 'Auto assignment pending' });
});
exports.default = taskRouter;
//# sourceMappingURL=taskRoutes.js.map