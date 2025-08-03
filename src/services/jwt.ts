//@ts-nocheck
import jwt from "jsonwebtoken";


export  function createToken(data){
    const token=jwt.sign(data,process.env.JWT_SECRET)
    return token;
}