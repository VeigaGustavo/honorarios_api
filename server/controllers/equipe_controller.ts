import express from "express";
import type { Request, Response, NextFunction } from "express";
import * as service from "../services/equipe_service.ts";

export async function getEquipe(req: Request, res: Response, next: NextFunction) {
  try {
    const equipe = await service.buscarEquipe();
    res.json(equipe);
  } catch (err) {
    next(err);
  }
}

export async function createMembroEquipe(req: Request, res: Response, next: NextFunction) {
  try {
    const membro = await service.criarMembroEquipe(req.body);
    res.status(201).json(membro);
  } catch (err) {
    next(err);
  }
}

export async function updateMembroEquipe(req: Request, res: Response, next: NextFunction) {
  try {
    await service.atualizarMembroEquipe(Number(req.params.id), req.body);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteMembroEquipe(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deletarMembroEquipe(Number(req.params.id));
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
