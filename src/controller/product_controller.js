import { produto } from "../DAO/banco.js";


export default class produtoController {
    getProdutos(req,res){
        try{
            const prod = produto();
            return res.status(200).json({sucess:true, produto:prod});

        }catch(error){
            console.log("erro ao buscar produtos");
            return res.status(401).json({sucess:false, message:"erro ao buscar produtos"});
        }
    }
    //lê o código de barra
    getProdutoCodigo(req,res){
        try{
            const{codigo} = req.body;            
            const prod = produto();
            const produtoEncontrado = prod.find(p => p.codigoBarra == codigo);
            if(!produtoEncontrado){                
                throw new Error("não foi encontrado o id");                              
            }
            return res.status(200).json({sucess: true, produto: produtoEncontrado.name})

        }catch(error){
            console.log("Erro ao buscar usuario por Id: ", error);
            return res.status(401).json({sucess:false, message:"erro ao buscar produto por id"});
        }
    }

    postCreate(req,res){
        try{
            const {name,codigoBarra,dataCadastro} = req.body;         

            if(!name || !codigoBarra || !dataCadastro) return res.status(401).json({sucess:false, message:"erro ao adionar produto novo"});
            const prod = produto();
            const tamanhoArray = prod.length +1;
            const produtoNovo = {id: tamanhoArray, name: name, codigoBarra:codigoBarra, dataCadastro: dataCadastro}
            prod.push(produtoNovo);
            console.log("o novo array: ", prod);
           return res.status(200).json({success:true, message:"produto adicionado com sucesso"});
            
        }catch(error){
            console.log("erro ao adicionar o novo produto: ", error);
            return res.status(400).json({success:false, message:"erro ao adicionar produto"});
        }
    }
    //muda o nome do produto 
    putProduto(req,res){
        try{
            const {name,codigoBarra} = req.body;
            if(!name || !codigoBarra ) return res.status(401).json({sucess:false, message:"erro ao adionar produto novo"});
            const produtos = produto();
            let encontrado = false;
            produtos.forEach(p => {
                if(codigoBarra === p.codigoBarra){
                    p.name = name;
                    encontrado = true;
                }
            });
            if(!encontrado){
                return res.status(400).json({success:false, message:"não foi possivel fazer a mudança"});                          
            }
            console.log("dado alterado: ", produtos);
            return res.status(200).json({success:true, message:"alterado com sucesso"});

        }catch(error){
            console.log("erro ao fazer upadate de produto: ", error);
            return res.status(401).json({success:false, message:"erro ao fazer update"});
        }
    }

    deleteProduto(req,res){
        try{
            const{id} = req.body;           
            if(!id)res.status(401).json({success:false, message:"id não encontrado"});
            const produtos = produto();
            const posicao = produtos.findIndex(p=> p.id == id);  
            if(posicao == -1){
                return res.status(200).json({success:false, message:"não foi entrado esse produto para deletar"});
            }
            produtos.splice(posicao,1);
            console.log(produtos);
            return res.status(200).json({sucess:true, message:"produto excluido corretamente"});
            
        }catch(error){
            console.log("erro ao deletar produto: ", error);
            return res.status(401).json({success:false, message:"não foi posivel deletar"});
        }
    }


}