import { verifyToken } from "../utils/token.js";

export function auth(req,res,next){
    //pega o header da requisição
    const authHeader = req.headers.authorization;
    const [type,token] = authHeader.split(" ");
    
    if(type !== "Bearer" || !token) return res.status(401).send("não foi encontrado token");
    try{
        req.user = verifyToken(token);
        next();

    }catch(error){
        console.log("erro ao verficar token");
        return res.status(401).json({success:false, message:"não foi possivel validar token"});
    }
    
}