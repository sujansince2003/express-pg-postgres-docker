import express, { Request, Response, NextFunction } from "express"
import "dotenv/config"
import cors from "cors"
import pool from "./config/db";
import errorHandler from "./middlewares/errorHandler";
const port = process.env.PORT || 3000;
const app = express()
import userRoutes from "./routes/userRoutes"
import createUserTable from "./data/createUsertable";
// middlewares

app.use(express.json());
app.use(cors())
app.use(express.urlencoded({ extended: true }));


// routes

app.get("/", async (req: Request, res: Response) => {
    const result = await pool.query("SELECT current_database()");
    res.send(`the db name is ${result.rows[0].current_database}`)

})

app.use("/api/user/v1", userRoutes)



//testing posgres db



// Error Handler 
app.use(errorHandler)

// create usertable
createUserTable()

//server running
app.listen(port, () => {
    console.log(`listen to port ${port}`)
})

