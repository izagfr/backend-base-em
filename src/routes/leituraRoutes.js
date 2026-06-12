import { Router } from 'express';
import LeituraController from '../controllers/LeituraController.js';

const router = Router();

router.get('/', LeituraController.listar);
router.get('/:id', LeituraController.buscar);
router.post('/', LeituraController.criar);
router.put('/:id', LeituraController.atualizar);
router.delete('/:id', LeituraController.excluir);

export default router;