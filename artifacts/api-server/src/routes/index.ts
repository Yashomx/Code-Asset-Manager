import { Router, type IRouter } from "express";
import healthRouter from "./health";
import funnelRouter from "./funnel/index";

const router: IRouter = Router();

router.use(healthRouter);
router.use(funnelRouter);

export default router;
