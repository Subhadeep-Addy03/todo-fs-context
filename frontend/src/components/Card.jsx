import React, { useState } from 'react'
import DeleteModal from './DeleteModal'
import { Link } from 'react-router-dom'
import { RiDeleteBin2Fill } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";

const Card = ({ title, id }) => {
    const [delModal, setDelModal] = useState(false)
    const [todoId, setTodoId] = useState(null)

    function handleDelte() {
        setDelModal(true)
        setTodoId(id)
    }

    return (
        <div className='bg-violet-300 w-[70] m-2 flex border border-2 border-black p-2 rounded justify-center'>
            <div className='w-[30%] scrollbar-hidden overflow-auto'>
                <span className='font-bold'>{title}</span>
            </div>
            <div className='w-[30%]'>
                <Link to={`/update/${id}`}>
                    <button className='me-3 bg-green-500 text-white p-1'><FaEdit /></button>
                </Link>
                <button className='bg-red-400 p-1' onClick={handleDelte}><RiDeleteBin2Fill /></button>
            </div>
            {

                delModal && <DeleteModal id={todoId} setDelModal={setDelModal} />
            }
        </div>
    )
}

export default Card