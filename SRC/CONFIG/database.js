// MongoDB
import mongoose from 'mongoose';
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, {
    dbName: 'SenaiBackend'
})
.then(() => console.log('Conectado ao MongoDB Atlas (Banco: SenaiBackend)'))
.catch(err => console.error('Erro ao conectar no MongoDB:', err));

const db = client.db('CRUDFilmes');
export const collection = db.collection('Filmes');
