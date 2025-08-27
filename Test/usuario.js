//Tabela de Usario
const Sequelize = require('sequelize');
const database = require('./database');
const Carros = require('./carros')

const Usuario = database.define("Usuario", {
    id: {
        primaryKey: true,
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
    },
    nome: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    CarroID: {
        type: Sequelize.INTEGER,
        references: {
        model: Carros, // Tabela alvo
        key: "id",
    },
        onDelete: "CASCADE",
    }
});

module.exports = Usuario;