//Importa o express para o arquivo
const express = require('express');

//Criando uma instância do express
const app = express();

//Portão padrão para o servidor
const PORT = 3000;

// Middleware para processar requisições com corpo em JSON.
// Isso faz com que 'req.body' esteja disponível com o JSON parseado.
app.use(express.json());

// Rota GET para a URL raiz
app.get('/', (req, res) => {
    res.send('Hello World!')
    // res.send('Bem vindo à nossa primeira API Back-end com Express!')
})

//Rota para o sobre da página
app.get('/sobre', (req, res) => {
    res.send('Esta é a página sobre da nossa aplicação!')
});

const produtos = [
    {id: 1, nome: 'Teclado Mecânico', preco: 450.00 },
    {id: 2, nome: 'Mouse Gamer', preco: 150.00 },
    {id: 3, nome: 'Monitor Ultrawide', preco: 1200.00 },
];

let nextid = 4

//Rota para listar todos os produtos
app.get('/api/produtos', (req, res) =>{
    res.json(produtos);
});

// Rota GET para buscar um produto específico por ID
app.get('/api/produtos/:id', (req, res) => {
  const idProduto = parseInt(req.params.id);
  const produtoEncontrado = produtos.find(p => p.id === idProduto);

  if (produtoEncontrado) {
    res.json(produtoEncontrado);
  } else {
    res.status(404).send('Produto não encontrado.');
  }
});

// Rota POST
app.post('/api/produtos', (req, res) => {
    // Acessa os valores da requisição via req.body
    const {nome, preco} = req.body

    // Validando se o valor e preço foram enviados
    if (!nome || preco === undefined) {
        return res.status(400).json({ message: 'nome e preço são obrigatórios'});
    }

    const novoProduto = {
        //Recebe um ID e incrementa ele para o próximo produto
        id: nextid++,
        nome, 
        preco
    }

    // Adiciona o novo produto no array
    produtos.push(novoProduto);

    // E retorna o produto criado com status 201 (created)
    res.status(201).json(novoProduto);
})

// Rota PUT para atualizar um produto existente por ID.
app.put('/api/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  // Encontra o índice do produto no array.
  const produtoIndex = produtos.findIndex(p => p.id === id);

  // Verifica se o produto foi encontrado.
  if (produtoIndex !== -1) {
    const { nome, preco } = req.body;

    // Validação simples: Pelo menos um campo deve ser fornecido.
    if (!nome && preco === undefined) { // Permite que preco seja 0
      return res.status(400).json({ message: 'Pelo menos um campo (nome ou preco) deve ser fornecido para atualização.' });
    }

    // Atualiza o produto existente no array.
    // Usamos o spread operator (...) para manter as propriedades existentes
    // e sobrescrever apenas as que foram fornecidas no req.body.
    produtos[produtoIndex] = {
      ...produtos[produtoIndex], // Mantém o ID e outras propriedades se não forem fornecidas
      nome: nome !== undefined ? nome : produtos[produtoIndex].nome, // Atualiza nome se fornecido
      preco: preco !== undefined ? preco : produtos[produtoIndex].preco // Atualiza preco se fornecido
    };

    // Retorna o produto atualizado.
    res.json(produtos[produtoIndex]);
  } else {
    // Se não encontrou, retorna 404 (Not Found).
    res.status(404).json({ message: 'Produto não encontrado para atualização.' });
  }
});

// Rota DELETE para excluir um produto por ID.
app.delete('/api/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = produtos.length; // Guarda o tamanho original do array

  // Filtra o array, removendo o produto com o ID especificado.
  produtos = produtos.filter(p => p.id !== id);

  // Verifica se a quantidade de produtos diminuiu (se um produto foi removido).
  if (produtos.length < initialLength) {
    // Se o produto foi removido, retorna status 204 (No Content).
    res.status(204).send(); // send() sem corpo para 204
  } else {
    // Se o produto não foi encontrado para exclusão, retorna 404.
    res.status(404).json({ message: 'Produto não encontrado para exclusão.' });
  }
});

//Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Para parar o servidor, pressione CRTL + C no terminal`)
})