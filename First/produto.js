//Tabela de Produto
const Sequelize = require('sequelize');
const database = require('./database');




const Produto = database.define('Produto',{
    id:{
        primaryKey:true,
        type:Sequelize.INTEGER,
        autoIncrement:true,
        allowNull:false
    },
    nome:{
        type:Sequelize.STRING,
        allowNull:false
    },
    preço:{
        type:Sequelize.DECIMAL
    }
})

module.exports = Produto;