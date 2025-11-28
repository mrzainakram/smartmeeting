"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const insightRouter = (0, express_1.Router)();
insightRouter.get('/', (_req, res) => {
    res.json({ insights: [], message: 'Productivity insights placeholder' });
});
exports.default = insightRouter;
//# sourceMappingURL=insightRoutes.js.map