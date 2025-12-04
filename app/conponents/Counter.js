'use client'
import { useState } from 'react'
export default function Counter() {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('')
    const [user, setUser] = useState({
        username: 'Mohamed',
        useremail: 'mohamed@example.com',
        userage: 30
    })
    const [todos, setTodos] = useState([])
    const incrementCount = () => {
        setCount(prevCount => prevCount + 1)
        console.log("Count= ", count)
    }

    const decrementCount = () => {
        setCount(prevCount => prevCount - 1)
        console.log("Count= ", count)
    }

    const resetCount = () => {
        setCount(0)
        console.log("Count= ", count)
    }

    const updateUser = () => {
        setUser(prevUser => ({
            ...prevUser,
            username: 'newUsername'
        }))
    }
    const addTodo = () => {
        setTodos(prevTodos => [...prevTodos, `Todo ${prevTodos.length + 1}`])
    }
    return (
        <div className="w-full max-w-md mx-auto">
            <header>
                <h2 className="text-xl font-bold text-center m-4">useState Hook Demonstration</h2>
            </header>
            <main className="space-y-4">
                {/* Number State */}
                <div className="bg-white text-black p-4 rounded-md border border-gray-300 mt-4">
                    <p className="text-lg font-bold">Count: {count}</p>
                    <button className="bg-green-500 text-white p-2 rounded-md m-2"
                        onClick={incrementCount}>Increment</button>
                    <button className="bg-blue-500 text-white p-2 rounded-md m-2"
                        onClick={decrementCount}>Decrement</button>
                    <button className="bg-pink-500 text-white p-2 rounded-md m-2"
                        onClick={resetCount}>Reset</button>
                    <div>{/* String State */}
                        <input
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mb-4 p-2 border border-gray-300 rounded-md"
                        />
                        <p>Hello, {name || 'Guest'}</p>
                    </div>
                    <div>{/* Object State */}

                        <button
                            onClick={updateUser}
                            className="bg-blue-500 text-white p-2 rounded-md"
                        >Update Username</button>
                        <p >User name: <span className="text-md font-bold">{user.username}</span></p>
                        <p >User eamil: <span className="text-md font-bold">{user.useremail}</span></p>
                        <p >User age: <span className="text-md font-bold">{user.userage}</span></p>

                    </div>
                    <div>{/* Array State */}

                        <button onClick={addTodo} className="bg-orange-500 text-white p-2 rounded-md m-2">Add

                            Todo</button>
                        <ul>
                            {todos.map((todo, index) => (
                                <li key={index}>{todo}</li>
                            ))}
                        </ul>

                    </div>
                </div>
            </main>
        </div>
    )
}