import axios from 'axios';
import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

// Initialize Context
const TodoContext = createContext();

// Create Provider Component
export const TodoProvider = ({ children }) => {
    const [todo, setTodo] = useState([])
    const [val, setVal] = useState("")
    const [flag, setFlag] = useState(false)

    async function addTodo(text) {

        if (val.trim() === "") {
            alert("Please Provide Task First !")
            return
        }
        if (todo.some((item) => item.title.toLowerCase() === val.toLowerCase())) {
            setVal("")
            alert("Todo Already Exist !")
            return
        }
        const data = {
            title: val
        }
        setFlag(false)
        const apiCall = await axios.post("http://localhost:9000/todo/create", data)
        console.log(apiCall);
        toast.success(apiCall.data.message)
        setFlag(true)
        setVal("")
    }

    async function getAll() {
        const apiCall = await axios.get("http://localhost:9000/todo/read")
        setTodo(apiCall.data.data)
    }

    async function delTodo(id) {
        const apiCall = await axios.delete(`http://localhost:9000/todo/delete/${id}`)
        toast.success(apiCall.data.message)
        getAll()
        
    }

      async function updateTodo(id,data) {
        const apiCall = await axios.put(`http://localhost:9000/todo/update/${id}`, data)
        console.log(apiCall);
        getAll()
        toast.success(apiCall.data.message)
    }

    useEffect(() => {
        getAll()
    }, [flag])

    return (
        <TodoContext.Provider value={{
            val,
            setVal,
            todo,
            addTodo,
            getAll,
            delTodo,
            updateTodo
        }}>
            {children}
        </TodoContext.Provider>
    );
}

// Custom hook for easy consumption
export const useTodo = () => useContext(TodoContext);