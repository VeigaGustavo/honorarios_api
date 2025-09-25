import { Router } from "express";
import * as controller from "../controllers/funcionario_controller.ts";

export const funcionariosRouter = Router();

funcionariosRouter.get("/", controller.getFuncionarios);
funcionariosRouter.post("/", controller.createFuncionario);
funcionariosRouter.put("/:id", controller.updateFuncionario);
funcionariosRouter.delete("/:id", controller.deleteFuncionario);
