import { Router } from "express";
import * as controller from "../controllers/servico_controller.ts";

export const servicosRouter = Router();

servicosRouter.get("/", controller.getServicos);
servicosRouter.post("/", controller.createServico);
servicosRouter.put("/:id", controller.updateServico);
servicosRouter.delete("/:id", controller.deleteServico);
