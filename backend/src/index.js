import express from "express";
import dotenv from "dotenv";
import router from "./routes/router.js";
import cors from "cors";
import { connectDB } from "./lib/db.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import messageRoutes from "./routes/message.route.js"


dotenv.config({ path: './src/.env' });

const port = process.env.PORT || 4000;

const app = express();
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cookieParser());

app.use(cors({
    origin: ['http://localhost:5173', 'https://localhost:4000'],
    credentials: true,
}));

app.get("/", (req, res) => {
    res.send("Server is running!");
});

app.use("/api/auth",router);
app.use("/api/message",messageRoutes);

connectDB();
app.listen(port, ()=>{
    console.log(`Server is running at port ${port}`)
});