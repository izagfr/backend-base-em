const axios = require("axios");


const api =
axios.create({

baseURL:"http://localhost:3000"

});



async function testar(){


try{


console.log(
await api.get("/api/health")
.then(r=>r.data)
);



console.log(
await api.get(
"/api/leituras?page=1&limit=5"
)
.then(r=>r.data)
);



const criado =
await api.post(
"/api/leituras",
{

station_id:"EM-TESTE-01",

timestamp:"2026-06-01T08:00:00-03:00",

temperature_c:26.7,

humidity_pct:72.4

}
);



console.log(criado.data);



const id =
criado.data.data.id;



console.log(

await api.get(
`/api/leituras/${id}`
)
.then(r=>r.data)

);



}catch(error){

console.log(
error.response?.data ||
error.message
);

}


}


testar();