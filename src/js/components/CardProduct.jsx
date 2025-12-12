export default function CardProduct({ id, name, price, description, selectedEditProduct }) {

    return (<div className="card" style={{ width: "18rem" }} onClick={() => { selectedEditProduct({ id, name, price, description }) }}>
        <div className="card-body">
            <h5 className="card-title">{name}</h5>
            <h6 className="card-subtitle mb-2 text-body-secondary">{price} </h6>
            <p className="card-text">{description}</p>
        </div>
    </div>)

}