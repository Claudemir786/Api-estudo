
import { users } from "../DAO/banco.js";
import { createToken } from "../utils/token.js";

export default class usersController{
    login(req,res){
       try{
        const{email,password} = req.body;     
        if(!email || !password) return res.status(401).send("não foram encontrados senha ou email");
        const user = users();        
        const userFind = user.find(u=> u.email === email && u.password === password);        
        if(!userFind)return res.status(401).send("usuário invalido");
        const token = createToken(userFind);
        return res.status(200).json({success:true, token:token});       

       }catch(error){
            console.log("Erro ao logar na conta: ", error);
            return res.status(400).json({success:false, message:"erro ao logar na conta"});
       } 
        
    }
}