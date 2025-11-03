import score from "../controllers/score.controller";
import { Router } from "express";
import scoreValidation from "../validations/score.validation";
import validateSchemaYup from "../middlewares/validate.middleware";

const router = Router();

router.post(
  "/",
  validateSchemaYup(scoreValidation.createScoreSchema),
  score.createScore
);
export default router;
