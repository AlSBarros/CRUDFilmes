import app from './SRC/APP.JS/app.js';

const PORT = 3003;

app.listen(PORT, () => {
    console.log(`\nServidor rodando em http://localhost:${PORT}\n`);
});
