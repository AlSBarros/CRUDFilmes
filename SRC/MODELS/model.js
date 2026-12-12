import { collection } from '../CONFIG/database.js';
import { ObjectId } from 'mongodb';

export async function cadastrarFilme(titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse) {
    return await collection.insertOne({
        titulo,
        diretor,
        anoLancamento,
        genero,
        duracaoMinutos,
        sinopse,
        registradoEm: new Date()
    })
};

export async function listarFilmes() {
    return await collection.find({}).toArray();
};

export async function buscarFilme(id) {
    return await collection.findOne({
        "_id": new ObjectId(id)
    });
}

export async function atualizarFilme(id, titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse) {
    return await collection.updateOne({_id: new ObjectId(id)}, {
        $set: {
            titulo,
            diretor,
            anoLancamento,
            genero,
            duracaoMinutos,
            sinopse
        }
    });
}

export async function excluirFilme(id) {
    return await collection.deleteOne({
        "_id": new ObjectId(id)
    });
}
