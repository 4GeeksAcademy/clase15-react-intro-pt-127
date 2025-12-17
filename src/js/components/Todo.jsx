import { useEffect, useState } from "react";
import todoServices from "../services/todoServices";



export default function Todo() {
    const [todoList, setTodoList] = useState([]);
    const [newTodo, setNewTodo] = useState("");
    const [editTodo, setEditTodo] = useState(null);


    // CREATE TODO
    async function handleAddTodo(e) {
        e.preventDefault()

        const newTodoFormatted = { label: newTodo, is_done: false }
        const data = await todoServices.createTodo(newTodoFormatted)
        setTodoList(prev => [...prev, data])
        setNewTodo("")

    }

    // EDIT TODO
    async function handleEditTodo(e, id) {
        e.preventDefault()

        const newTodoFormatted = { label: editTodo.label, is_done: false }
        const data = await todoServices.updateTodo(id, newTodoFormatted)

        setTodoList(prev => prev.map(member => member.id === data.id ? data : member))
        setEditTodo(null)
    }

    //DELETE TODO
    async function handleDelete(id) {
        const data = await todoServices.deleteTodo(id)
        console.log("RESPUESTA DELETE", data)
        setTodoList(prev => prev.filter(member => member.id !== id))

    }

    async function handleAllTodosDelete() {
        const todoListPromises = todoList.map((todo) => {
            return todoServices.deleteTodo(todo.id)
        })

        console.log(todoListPromises)
        await Promise.all([...todoListPromises])
        setTodoList([])

    }


    useEffect(() => {
        async function fetchTodos() {
            const data = await todoServices.getUserWithTodos()
            setTodoList(data.todos)
        }

        fetchTodos()
    }, [])

    return (
        <div className="card p-3 mb-4 mt-4 mx-auto" style={{ "width": "40rem" }}>
            <section className="d-flex justify-content-between m-2">
                <h4 className="mb-3">Todo List</h4>
                <button className="btn btn-danger" onClick={handleAllTodosDelete}> Eliminamos todas las tareas</button>
            </section>

            {/* TODO INPUT */}
            <form className="mb-2 d-flex" onSubmit={(e) => handleAddTodo(e)}>
                <input
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="New post title"
                    className="form-control me-2"
                />
                <button className="btn btn-success" type='submit'>
                    Add
                </button>
            </form>


            {/* LISTADO DE TAREAS */}
            <ul className="list-group">
                {todoList.map((todo) => (
                    <li
                        key={todo.id}
                        className="list-group-item d-flex align-items-center"
                    >
                        {editTodo && editTodo.id === todo.id ? (
                            <>
                                <input
                                    value={editTodo.label}
                                    onChange={(e) => setEditTodo(prev => ({ id: prev.id, label: e.target.value }))}
                                    placeholder="Edit title"
                                    className="form-control me-2"
                                />
                                <button
                                    className="btn btn-primary btn-sm me-2"
                                    onClick={(event) => handleEditTodo(event, todo.id)}
                                >
                                    Save
                                </button>

                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setEditTodo(null)}
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <div className='d-flex justify-content-between w-100'>
                                <span className="me-2">{todo.label}</span>
                                <section>
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => setEditTodo(todo)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(todo.id)}
                                    >
                                        Delete
                                    </button>
                                </section>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
