// METHOD GET

async function getUserWithTodos() {

    const response = await fetch(`https://playground.4geeks.com/todo/users/Alvaro`, { method: 'GET' })

    if (!response.ok) {
        const data = createUser()
        console.log(data)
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
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo)
    })

    const data = await response.json()

    return data;
}

const todoServices = {
    createUser,
    createTodo,
    updateTodo,
    getUserWithTodos
}

export default todoServices;

