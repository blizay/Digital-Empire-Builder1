import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import bookingRouter from "./booking";
import chatRouter from "./chat";
import blogRouter from "./blog";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(bookingRouter);
router.use(chatRouter);
router.use(blogRouter);

export default router;
