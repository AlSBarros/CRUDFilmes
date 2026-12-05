import { Router } from 'express';
import {cadastrarFilmeController, listarFilmesController, buscarFilmeController, atualizarFilmeController, excluirFilmeController} from '../CONTROLLERS/controller.js';

const router = Router();

// Rotas
    // Rota para cadastro de filmes
    router.post('/', cadastrarFilmeController);
    // Rota para listagem de filmes
    router.get('/', listarFilmesController);
    // Rota para busca de filme por ID
    router.get('/:id', buscarFilmeController);
    // Rota para atualização de informações de um filme
    router.put('/:id', atualizarFilmeController);
    // Rota para exclusão de um filme
    router.delete('/:id', excluirFilmeController);


export default router;