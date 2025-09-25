import { Router } from 'express';
import * as controller from '../controllers/proposta_controller.ts';

export const propostasRouter = Router();

propostasRouter.get('/', controller.getPropostas);
propostasRouter.post('/', controller.createProposta);
propostasRouter.put('/:id', controller.updateProposta);
propostasRouter.delete('/:id', controller.deleteProposta);
