import { Router } from "express";
import * as controller from "../controllers/equipe_controller.ts";

export const equipeRouter = Router();

equipeRouter.get("/", controller.getEquipe);
equipeRouter.post("/", controller.createMembroEquipe);
equipeRouter.put("/:id", controller.updateMembroEquipe);
equipeRouter.delete("/:id", controller.deleteMembroEquipe);
