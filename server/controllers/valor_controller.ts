import express from "express";
import type { Request, Response, NextFunction } from "express";
import * as service from "../services/valor_service.ts";

export async function getValores(req: Request, res: Response, next: NextFunction) {
  try {
    const valores = await service.buscarValores();
    res.json(valores);
  } catch (err) {
    next(err);
  }
}

export async function createValor(req: Request, res: Response, next: NextFunction) {
  try {
    const valor = await service.criarValor(req.body);
    res.status(201).json(valor);
  } catch (err) {
    next(err);
  }
}

export async function updateValor(req: Request, res: Response, next: NextFunction) {
  try {
    await service.atualizarValor(Number(req.params.id), req.body);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteValor(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deletarValor(Number(req.params.id));
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
