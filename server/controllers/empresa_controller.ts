import express from "express";
import type { Request, Response, NextFunction } from "express";
import * as service from "../services/empresa_service.ts";

export async function getEmpresas(req: Request, res: Response, next: NextFunction) {
  try {
    const empresas = await service.buscarEmpresas();
    res.json(empresas);
  } catch (err) {
    next(err);
  }
}

export async function createEmpresa(req: Request, res: Response, next: NextFunction) {
  try {
    const empresa = await service.criarEmpresa(req.body);
    res.status(201).json(empresa);
  } catch (err) {
    next(err);
  }
}

export async function updateEmpresa(req: Request, res: Response, next: NextFunction) {
  try {
    await service.atualizarEmpresa(Number(req.params.id), req.body);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

export async function deleteEmpresa(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deletarEmpresa(Number(req.params.id));
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
