const Usuario = require('./usuario');

(async()=>{
    const database = require('./database')
    const Usario = require('./usuario')
    const Carros = require('./carros')
    Usuario.hasMany(Carros, { foreignKey: "CarroID" });
    Carros.belongsTo(Usuario, { foreignKey: "UsuarioID" });
    
    const carroDesejado = await Carros.findOne({
      where: {
        nome: "Ferrari",
      },
    });

    const novoUsuario = Usario.create({
        nome:'Isaque',
        CarroID:carroDesejado.id
    })
    
    await database.sync()
    
    
})();