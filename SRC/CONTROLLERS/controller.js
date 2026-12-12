import {cadastrarFilme, listarFilmes, buscarFilme, atualizarFilme, excluirFilme} from "../MODELS/model.js";
import { collection } from '../CONFIG/database.js';
import { ObjectId } from 'mongodb';

export async function cadastrarFilmeController(req, res) {
    const currentYear = new Date().getFullYear();
    const { titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse } = req.body;
    try {
        if(!titulo || !diretor || (!anoLancamento || (anoLancamento < 1895 || anoLancamento > (currentYear+2))) || !genero || (!duracaoMinutos || duracaoMinutos <= 5) || !sinopse)
            return res.status(400).json({ mensagem: 'Campos não preenchidos corretamente.' });
        if(await collection.findOne({titulo, anoLancamento}) != null)
            return res.status(409).json({ mensagem: 'Filme já cadastrado.' });
        const resultado = await cadastrarFilme(titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse);
        res.status(201).json({ mensagem: 'Filme cadastrado com sucesso.', id: resultado.insertedId });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao cadastrar filme.'});
    }
};

export async function listarFilmesController(req, res) {
    try {
        const filmes = await listarFilmes();
        return res.status(200).json(filmes);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar filmes.'});
    }
};

export async function buscarFilmeController(req, res) {
    try {
        const { id } = req.params;
        if(!ObjectId.isValid(id))
            return res.status(400).json({ erro: 'ID do filme informado é inválido.' });
        
        const filme = await buscarFilme(id);
        if (filme == null)
            return res.status(404).json({ erro: 'Filme não encontrado.' });
        return res.status(200).json(filme);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar filme.'});
    }
};

export async function atualizarFilmeController(req, res) {
    const currentYear = new Date().getFullYear();
    const { titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse } = req.body;
    try {
        const { id } = req.params;
        if(!ObjectId.isValid(id))
            return res.status(400).json({ erro: 'ID do filme informado é inválido.' });
        else {
            if (!titulo || !diretor || (!anoLancamento || (anoLancamento < 1895 || anoLancamento > (currentYear+2))) || !genero || (!duracaoMinutos || duracaoMinutos <= 5) || !sinopse)
                return res.status(400).json({ erro: 'Campos não preenchidos corretamente.' });
            const duplicado = await collection.findOne({ titulo, anoLancamento, _id: { $ne: new ObjectId(id) }});
            if (duplicado)
                return res.status(409).json({ mensagem: `Informações já existentes em outro filme cadastrado. \n${await buscarFilme(id)}` });
        }
        await atualizarFilme(id, titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse);
        const filmeAtualizado = await buscarFilme(id);
        return res.status(200).json({ mensagem: 'Informações do filme atualizadas com sucesso.', filme: filmeAtualizado });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao atualizar filme.'});
    }
};

export async function excluirFilmeController(req, res) {
    try {
        const { id } = req.params;
        if(!ObjectId.isValid(id))
            return res.status(400).json({ erro: 'ID do filme é obrigatório.' });
        if(await buscarFilme(id) == null)
            return res.status(404).json({ erro: 'Filme não encontrado.' });
        await excluirFilme(id);
        return res.status(200).json({ mensagem: 'Filme excluído com sucesso.' });
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao excluir filme.'});
    }
};