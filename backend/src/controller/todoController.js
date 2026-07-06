import todoSchema from "../model/todoSchema.js"

//create todo
export const createTodo = async (req, res) => {
    try {
        const { title } = req.body
        const createTodo = await todoSchema.create({ title })
        return res.status(201).json({
            success: true,
            message: "Todo Created successful ",
            data: createTodo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Todo not Created"
        })
    }

}

//getall todo

export const getAllTodo = async (req, res) => {
    try {
        const readTodo = await todoSchema.find({})
        return res.status(200).json({
            success: true,
            message: "Todo Fetched",
            data: readTodo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Todo not Fetched"
        })
    }

}

//delete todo

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params
        const delTodo = await todoSchema.findByIdAndDelete({ _id: id })
        if (!delTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not Found or already deleted"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Todo deleted",
            data: delTodo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//update todo

export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params
        const { title } = req.body
        const editTodo = await todoSchema.findById({ _id: id })
        if (!editTodo) {
            return res.status(404).json({
                success: false,
                message: "Todo not Found"
            })
        }
        editTodo.title = title
        await editTodo.save()
        return res.status(200).json({
            success: true,
            message: "Todo Updated",
            data: editTodo
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Todo not Updated"
        })
    }
}

//getone todo

export const getOneTodo = async (req, res) => {
    try {
        const { id } = req.params
        const getOne = await todoSchema.findById({ _id: id })
        if (!getOne) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "One todo Fetched",
            data: getOne
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Todo not Fetched"
        })
    }

}