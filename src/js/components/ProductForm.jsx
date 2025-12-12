import { useEffect, useState } from "react"

export default function ProductForm({ addNewProduct, editProduct,
    editedProduct
}) {
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [description, setDescription] = useState("")

    function handleCreateProduct(event) {
        event.preventDefault()
        addNewProduct({ name, price, description })
        setName("")
        setPrice(0)
        setDescription("")
    }

    function handleEditProduct(event) {
        event.preventDefault()
        console.log("ENTRAMOSSSS")
        editedProduct({ id: editProduct.id, name, price, description })
        setName("")
        setPrice(0)
        setDescription("")
    }


    useEffect(() => {
        if (editProduct) {
            setName(editProduct.name)
            setPrice(editProduct.price)
            setDescription(editProduct.description)
        }

    }, [editProduct])

    return (
        <form className='mx-auto' style={{ width: "30rem" }} onSubmit={(event) => editProduct ? handleEditProduct(event) : handleCreateProduct(event)}>
            <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" className="form-control" id="name" aria-describedby="emailHelp" value={name} onChange={(e) => {
                    setName(e.target.value)
                }} />
            </div>

            <div className="mb-3">
                <label htmlFor="price" className="form-label">Price</label>
                <input type="number" className="form-control" id="price" value={price} onChange={(e) => {
                    setPrice(e.target.value)
                }} />
            </div>

            <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea className="form-control" aria-label="With textarea" id="description" value={description} onChange={(e) => {
                    setDescription(e.target.value)
                }} />
            </div>

            <button type="submit" className="btn btn-primary">Añadir</button>
        </form>
    )
}