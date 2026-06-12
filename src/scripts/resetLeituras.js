const sequelize = require("../config/database");
const ensureDatabase = require("../config/ensureDatabase");

const service = require("../services/LeituraService");


async function executar(){


await ensureDatabase();

await sequelize.authenticate();

await sequelize.sync();


await service.limpar();


console.log(
"Leituras apagadas com sucesso"
);


await sequelize.close();


}


executar();