import express from "express";
import cors from "cors";
import type { Express, Request, Response } from "express";

const app: Express = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        message: "Server staus OK"
    })
})


export default app
