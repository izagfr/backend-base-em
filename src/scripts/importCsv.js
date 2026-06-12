const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const sequelize = require("../config/database");
const ensureDatabase = require("../config/ensureDatabase");

const service = require("../services/LeituraService");


async function iniciar(){


try{


await ensureDatabase();

await sequelize.authenticate();

await sequelize.sync();



if(process.argv.includes("--clear")){

    await service.limpar();

    console.log("Tabela limpa");

}



const lista=[];


const arquivo =
path.resolve(
    __dirname,
    "../../data/em.csv"
);



fs.createReadStream(arquivo)

.pipe(csv())


.on("data",(linha)=>{

    lista.push(linha);

})


.on("end",async()=>{


    await service.importar(lista);


    console.log(
        `${lista.length} leituras importadas`
    );


    await sequelize.close();


});



}catch(error){

console.log(error);

}



}


iniciar();