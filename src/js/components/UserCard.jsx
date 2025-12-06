
export default function UserCard({ name, age, work }) {



    return (
        <div className="card m-2" style={{ "width": "18rem" }}>
            <img src="https://testingbot.com/free-online-tools/random-avatar/200" className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{name}</h5>
                <p className="card-text">{age}</p>
                <p className="card-text">{work}</p>
            </div>
        </div>)
}