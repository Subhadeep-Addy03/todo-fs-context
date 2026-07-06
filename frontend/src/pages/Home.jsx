
import Header from '../components/Header'
import Footer from '../components/Footer'
import Mainsection from '../components/Mainsection'
import { useTodo } from '../context/TodoContext'

const Home = () => {

    const {val, setVal, todo, addTodo} = useTodo()
   
    return (
        <>
            <Header />
            <div className='text-center mb-2 mt-7'>
                <input type="text" value={val} placeholder='Enter Task' className='w-[30%] rounded border border-3 me-2 p-2 bg-gray-200 mt-20' onChange={(e) => setVal(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            addTodo()
                        }
                    }

                    } />
                <button onClick={addTodo} className='w-[10%] text-indigo-800 hover:text-black hover:bg-green-300 font-bold rounded bg-green-400 p-2'>Add</button>
            </div>
            <Mainsection todo={todo} />
            <Footer />

        </>
    )
}

export default Home