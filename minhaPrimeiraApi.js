const http = require('http');

const servidor = http.createServer(`
    <html>
        <head>
            <title>Minha API</title>
            <body>
                <h1>Hello World!</h1>
                <h1>Meu servidor - Guilhermo</h1>
            </body>
        </head>
    </html>
`);

console.log('Servidor executando na porta 3000');
servidor.listen(3000);