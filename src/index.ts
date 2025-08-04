import express, { Request, Response, NextFunction } from "express"
import "dotenv/config"
import cors from "cors"
import pool from "./config/db";
const port = process.env.PORT || 3000;
const app = express()

// middlewares

app.use(express.json());
app.use(cors())
app.use(express.urlencoded({ extended: true }));

// routes

app.get("/", async (req: Request, res: Response) => {
    const result = await pool.query("SELECT current_database()");
    res.send(`the db name is ${result.rows[0].current_database}`)

})




//testing posgres db

app.use((req: Request, res: Response) => {
    res.status(404).send("Cannot find the Route");
});

// Error Handler 
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).send("Something went wrong!");
});


//server running
app.listen(port, () => {
    console.log(`listen to port ${port}`)
})

