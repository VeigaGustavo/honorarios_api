import { Router } from "express";
import * as controller from "../controllers/empresa_controller.ts";

export const empresasRouter = Router();

empresasRouter.get("/", controller.getEmpresas);
empresasRouter.post("/", controller.createEmpresa);
empresasRouter.put("/:id", controller.updateEmpresa);
empresasRouter.delete("/:id", controller.deleteEmpresa);