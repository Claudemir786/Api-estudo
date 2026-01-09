import { Router } from "express";//importa o Router do express
import produtoController from "../controller/product_controller.js";
import usersController from "../controller/users_controller.js";
import { auth } from "../middlewares/authMiddleware.js";

//importa a classe da controller
const prod = new produtoController();
const user = new usersController();
//guarda dentro de uma variavel o Router
 const routes = Router();

//utiliza as rotas
routes.get("/api/produtos", auth, prod.getProdutos);
routes.get("/api/produto/id", auth, prod.getProdutoCodigo);
routes.post("/api/create", auth, prod.postCreate);
routes.put("/api/update", auth, prod.putProduto);
routes.delete("/api/delete", auth, prod.deleteProduto);

//rotas de usuario
routes.post("/api/login", user.login);

//exporta para utilizar la no server.js
export default routes; 