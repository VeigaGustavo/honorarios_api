import { Router } from "express";
import * as controller from "../controllers/valor_controller.ts";

export const valoresRouter = Router();

valoresRouter.get("/", controller.getValores);
valoresRouter.post("/", controller.createValor);
valoresRouter.put("/:id", controller.updateValor);
valoresRouter.delete("/:id", controller.deleteValor);
