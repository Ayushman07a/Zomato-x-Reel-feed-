import mongoose from "mongoose";
import { MongoClient } from "mongodb";
import 'dotenv/config'
import dns from "node:dns";

// Use Google DNS to resolve MongoDB Atlas SRV records
// (fixes ECONNREFUSED on ISP DNS that can't resolve SRV records)
dns.setServers(["8.8.8.8", "8.8.4.4"]);



export default function ConnectDB() {
    return mongoose.connect(process.env.MONGO_URI, {
        family: 4,
    })
    .then( ()=>{
        console.log("Server connect to DATABASE");
        
    })
    .catch( (err)=>{
        console.log("DATABASE NOT CONNECTED:", err.message);
        // Continue running even if DB fails to connect
        
})
}