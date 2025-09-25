import express from "express";
import type { Request, Response, NextFunction } from "express";
import * as service from "../services/servico_service.ts";

export async function getServicos(req: Request, res: Response, next: NextFunction) {
  try {
    const servicos = await service.buscarServicos();
    res.json(servicos);
  } catch (err) {
    next(err);
  }
}

export async function createServico(req: Request, res: Response, next: NextFunction) {
  try {
    const servico = await service.criarServico(req.body);
    res.status(201).json(servico);
  } catch (err) {
    next(err);
  }
}

export async function updateServico(req: Request, res: Response, next: NextFunction) {
  try {
    await service.atualizarServico(Number(req.params.id), req.body);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteServico(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deletarServico(Number(req.params.id));
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
