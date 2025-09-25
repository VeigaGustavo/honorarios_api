import express from "express";
import type { Request, Response, NextFunction } from "express";
import * as service from "../services/funcionario_service.ts";

export async function getFuncionarios(req: Request, res: Response, next: NextFunction) {
  try {
    const funcionarios = await service.buscarFuncionarios();
    res.json(funcionarios);
  } catch (err) {
    next(err);
  }
}

export async function createFuncionario(req: Request, res: Response, next: NextFunction) {
  try {
    const funcionario = await service.criarFuncionario(req.body);
    res.status(201).json(funcionario);
  } catch (err) {
    next(err);
  }
}

export async function updateFuncionario(req: Request, res: Response, next: NextFunction) {
  try {
    await service.atualizarFuncionario(Number(req.params.id), req.body);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteFuncionario(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deletarFuncionario(Number(req.params.id));
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
