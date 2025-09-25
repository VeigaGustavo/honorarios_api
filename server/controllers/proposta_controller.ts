import express from "express";
import type { Request, Response, NextFunction } from "express";
import * as service from '../services/proposta_service.ts';

export async function getPropostas(req: Request, res: Response, next: NextFunction) {
  try {
    const propostas = await service.buscarPropostas();
    res.json(propostas);
  } catch (err) {
    next(err);
  }
}

export async function createProposta(req: Request, res: Response, next: NextFunction) {
  try {
    const proposta = await service.criarProposta(req.body);
    res.status(201).json(proposta);
  } catch (err) {
    next(err);
  }
}

export async function updateProposta(req: Request, res: Response, next: NextFunction) {
  try {
    await service.atualizarProposta(Number(req.params.id), req.body);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteProposta(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deletarProposta(Number(req.params.id));
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
