import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import UserCard from "./UserCard";

const usersData = [
	{ name: "Ana", age: 28, work: "Ingeniera" },
	{ name: "Luis", age: 34, work: "Diseñador" },
	{ name: "Marta", age: 22, work: "Desarrolladora" },
	{ name: "Carlos", age: 40, work: "Profesor" },
]



//create your first component
const Home = () => {

	const [users, setUsers] = useState([])
	const [loading, setLoading] = useState(true)
	const [showUsers, setShowUsers] = useState(true)



	useEffect(() => {
		setLoading(true)

		setTimeout(() => {
			setUsers(usersData)
			setLoading(false)
		}, 2000)
	}, [])

	function handleShowUsers() {
		setShowUsers(prev => !prev)
	}


	return (
		<>
			<Navbar />


			<div className="p-4 container-fluid d-flex flex-column align-items-center">
				{loading ? (
					<div class="spinner-border mt-4" role="status">
						<span class="visually-hidden">Loading...</span>
					</div>) :
					(<div className='row'>
						{showUsers ? users.map((user, index) => {
							return (
								<div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center">
									<UserCard name={user.name} age={user.age} work={user.work} />
								</div>)
						}) : null}

						<div className="d-flex justify-content-center mt-3">
							< button className="btn btn-success w-25" onClick={handleShowUsers}> {showUsers ? "OCULTAMOS" : "MOSTRAMOS"} USUARIOS
							</button >
						</div>
					</div>)

				}
			</div >
		</>
	)
};

export default Home;