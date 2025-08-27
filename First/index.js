(async () =>{
  const database = require("./database");
  const Produto = require("./produto");
  await database.sync();

  //TODO Criação de novo produto na tabela
  const novoProduto = await Produto.create({
    nome: "Monitor",
    preço: 29,
  });
  //TODO Consulta de dados : 
  const produtosALL = await Produto.findAll(); //! Exibe todos os dados da tabela
  const produtosID = await Produto.findByPk(); //! Exibe todos os dados da tabela com o Id entre ()

  const produtosWHERE = await Produto.findAll({
    where: {
      preço: 29,
    },
  }); //! Exibe todos os dados da tabela em que o atributo seja igual ao dentro de {where}

  //* await produtosID.destroy(); //! Destroy o item selecionado
  console.log(produtosWHERE);
})();