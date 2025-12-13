import { useEffect, useState } from "react";
import CardUser from "./CardUser";
import userServices from "../services/userServices";

export default function () {


    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function getUsers() {
            setLoading(true)
            const usersData = await userServices.getUsers()
            setUsers(usersData)
            setLoading(false)
        }

        getUsers()


    }, [])

    async function handleRefresUsers() {

        const usersData = await userServices.getUsers()
        setUsers(usersData)
    }




    if (loading) {
        ("ENTRAMOSSS")
        return (<p>
            CARGANDO DATOS.....
        </p>)
    }

    return (
        <div className="container-fluid">
            <h1>Usuarios</h1>

            {/* <ProductForm addNewProduct={addNewProduct} editProduct={editProduct} editedProduct={editedProduct} /> */}

            <div className="row">

                {users.map((user, index) => {
                    return (
                        <div key={index} className="col-4 d-flex justify-content-center mt-3">
                            <CardUser id={user.id} name={user.name} email={user.email} phone={user.phone} />
                        </div>
                    )
                }
                )}

            </div>


            <div className='d-flex justify-content-center mt-4'>

                <button className='btn btn-success' onClick={handleRefresUsers}> REFRESCAR USUARIOS

                </button>
            </div>
        </div>
    );
}