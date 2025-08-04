import express, { Request, Response } from "express"

const app = express()


app.get("/", (req: Request, res: Response) => {
    res.send("hello")
})

app.listen(8000, () => {
    console.log("listen to port 8000")
})

