export default function CardProduct({ name, price, description }) {

    return (<div className="card" style={{ width: "18rem" }}>
        <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <h6 className="card-subtitle mb-2 text-body-secondary">{price} </h6>
            <p className="card-text">{description}</p>
        </div>
    </div>)

}