import "reflect-metadata";
import { PORT } from "./config/enviroments";
import server from "./server";
import { AppDataSource } from "./config/data-source";


AppDataSource
    .initialize()
    .then(()=>{
        server.listen(PORT,()=>{
    console.log(`servidor escuchando en http://localhost:${PORT}`);
});
    })
    .catch((error)=>{
        console.log(error)
    })



