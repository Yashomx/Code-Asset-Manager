import { Router } from "express";
import generateRouter from "./generate";

const router = Router();

router.use("/funnel", generateRouter);

export default router;
