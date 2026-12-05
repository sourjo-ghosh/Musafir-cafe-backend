import { error } from "node:console";
import pool from "./db.js";

pool.query('SELECT NOW()', (err, res) =>{
  
    if(err){
        console.error("Connection Failed", error)
    } else {
        console.log("Connection Successful", res.rows[0])
    }
  
})