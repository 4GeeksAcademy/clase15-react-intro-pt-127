// METHOD GET

async function getUsers(){

    const response = await fetch(`https://jsonplaceholder.typicode.com/users`,{method:'GET'})

    if(!response.ok){
        //MANDAMOS ALERT O CONSOLE.LOG
    }
    const data = await response.json()

    return data;
}

const userServices= {
    getUsers
}

export default userServices;

