import express from "express"
import { dbConnect } from "./src/config/dbConnect.js"
import todoRoute from "./src/route/todoRoute.js"
import dotenv from "dotenv/config"
import cors from "cors"

const app = express()
const portNo = process.env.PORT

app.use(express.json())
app.use(cors())
app.use("/todo", todoRoute)

dbConnect()

app.listen(portNo, () => {
    console.log(`Server is running at port no : ${portNo}`);
})