// METHOD GET

async function getUserWithTodos() {

    const response = await fetch(`https://playground.4geeks.com/todo/users/Alvaro`)

    if (!response.ok) {
        const data = createUser()
        return data
    }

    const data = await response.json()

    return data;
}

async function createUser() {
    const response = await fetch(`https://playground.4geeks.com/todo/users/Alvaro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
    })

    if (response.ok) {
        const data = await getUserWithTodos()
        return data
    }
}

async function createTodo(todo) {
    const response = await fetch(`https://playground.4geeks.com/todo/todos/Alvaro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo)
    })


    const data = await response.json()

    return data;
}

async function updateTodo(id, todo) {
    const response = await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo)
    })

    const data = await response.json()

    return data;
}


async function deleteTodo(id) {
    const response = await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
        method: "DELETE",
    })

    return response
}

const todoServices = {
    createUser,
    createTodo,
    updateTodo,
    getUserWithTodos,
    deleteTodo
}

export default todoServices;

