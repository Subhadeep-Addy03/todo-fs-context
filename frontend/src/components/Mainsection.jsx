import React from 'react'
import Card from './Card'

const Mainsection = ({ todo}) => {
    return (
        <div className='text-center mt-6 scroll'>
            {
                todo.map((item) =>
                // <div className="bg-gray-200 m-2 " key={item._id}>{item.title}</div>
                {
                    return <Card key={item._id} title={item.title} id={item._id} />
                }
                )
            }
        </div>
    )
}

export default Mainsection