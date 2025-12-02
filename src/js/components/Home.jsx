import Navbar from "./Navbar";
import UserCard from "./UserCard";

//create your first component
const Home = () => {

	const users = [
		{ name: "Ana", age: 28, work: "Ingeniera" },
		{ name: "Luis", age: 34, work: "Diseñador" },
		{ name: "Marta", age: 22, work: "Desarrolladora" },
		{ name: "Carlos", age: 40, work: "Profesor" },
	];


	return (
		<>
			<Navbar />



			<div className='row'>
				{users.map((user, index) => {
					return (
						<div key={index} className="col-4">
							<UserCard name={user.name} age={user.age} work={user.work} />
						</div>)
				})}
			</div>
			
		</>
	)
};

export default Home;