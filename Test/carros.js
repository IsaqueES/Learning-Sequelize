//Tabela de Carros
const Sequelize = require('sequelize');
const database = require('./database');

const Carros = database.define("Carros", {
    id: {
        primaryKey: true,
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
    },
    nome: {
        type: Sequelize.STRING,
        allowNull: false,
    }
});

module.exports = Carros;