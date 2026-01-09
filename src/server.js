import express from "express"
import cors from "cors"
import routes from "./routes/routes.js"
const app = express();
app.use(express.json());
app.use(cors());
app.use(routes)


app.listen(3000, ()=>console.log("server running port 3000"));

