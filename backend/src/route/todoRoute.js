import express from "express"
import { createTodo, deleteTodo, getAllTodo, getOneTodo, updateTodo } from "../controller/todoController.js"

const todoRoute = express.Router()

todoRoute.post("/create", createTodo)
todoRoute.get("/read", getAllTodo)
todoRoute.delete("/delete/:id", deleteTodo)
todoRoute.put("/update/:id", updateTodo)
todoRoute.get("/getOne/:id", getOneTodo)

export default todoRoute