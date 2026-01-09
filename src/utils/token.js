import jwt from "jsonwebtoken";
const TOKEN ="djcfbhdbff51f5fdewDVghavdefdddsaHWD";

export function createToken(user){
    
    const token = jwt.sign({name:user.name, email:user.email},TOKEN,{expiresIn: "1h"});
    console.log("token criado com sucesso");    
    return token;
}

export function verifyToken(token){
    return jwt.verify(token, TOKEN)
}