import { useState } from "react";

const initialTodos = [
    { id: 1, label: "Learn React" },
    { id: 2, label: "Build a Todo app" },
    { id: 3, label: "Master hooks" }
];

export default function Todo() {
    const [todoList, setTodoList] = useState([...initialTodos]);
    const [newTodo, setNewTodo] = useState("");
    const [editTodo, setEditTodo] = useState(null);


    // CREATE TODO
    function handleAddTodo(e) {
        e.preventDefault()
        setTodoList(prev => [...prev, { id: prev.length + 1, label: newTodo }])

    }

    // EDIT TODO
    function handleEditTodo(e) {
        e.preventDefault()

        setTodoList(prev => prev.map(member => member.id === editTodo.id ? editTodo : member))
        setEditTodo(null)
    }

    //DELETE TODO
    function handleDelete(id) {
        setTodoList(prev => prev.filter(member => member.id !== id))

    }




    return (
        <div className="card p-3 mb-4 mt-4 mx-auto" style={{ "width": "40rem" }}>
            <h4 className="mb-3">Todo List</h4>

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
                                    onClick={(event) => handleEditTodo(event)}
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
