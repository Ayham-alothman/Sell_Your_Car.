import { Router } from "express";
import { ValditionDataVarifyPhone } from "../middleware/valdition_data/valdition/valdition.data.virfy.phone";

const router =Router();

router.post(`/phone`,ValditionDataVarifyPhone);

export default router;