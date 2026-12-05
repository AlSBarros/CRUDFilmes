import { collection } from '../CONFIG/database.js';

export async function cadastrarFilme(titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse) {
    await collection.insertOne({
        id: new Number,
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
    return await collection.findOne({id});
}

export async function atualizarFilme(id, titulo, diretor, anoLancamento, genero, duracaoMinutos, sinopse) {
    await collection.updateOne({id}, {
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
    await collection.deleteOne({id});
}
