import { useEffect, useState } from "react";
import CardProduct from "./CardProduct";
import ProductForm from "./ProductForm";

const productsList = [
    { id: 1, name: "camiseta", price: 10, description: "camiseta de algodón" },
    { id: 2, name: "pantalón", price: 25, description: "pantalón de licra" },
    { id: 3, name: "zapatos", price: 45, description: "zapatos deportivos" },
    { id: 4, name: "gorra", price: 15, description: "gorra de algodón" }
]

export default function Shop() {


    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [editProduct, setEditProduct] = useState(null)

    useEffect(() => {
        setLoading(true)
        //LLAMARIAS A LA API 
        setTimeout(() => {
            setProducts(prev => [...prev, ...productsList])
            setLoading(false)
        }, 100)

    }, [])

    function addNewProduct({ name, price, description }) {

        setProducts((prev) => [...prev, { name: name, price: price, description: description }])
    }

    function selectedEditProduct(product) {
        setEditProduct({ id: product.id, name: product.name, price: product.price, description: product.description })
    }

    function editedProduct(product) {
        console.log(product)
        setProducts((prev) => prev.map(member => member.id === product.id ? product : member))
        setEditProduct(null)

    }

    if (loading) {
        console.log("ENTRAMOSSS")
        return (<p>
            CARGANDO DATOS.....
        </p>)
    }

    return (
        <div className="container-fluid">
            <h1>Tienda</h1>

            <ProductForm addNewProduct={addNewProduct} editProduct={editProduct} editedProduct={editedProduct} />

            <div className="row">

                {products.map((product, index) => {
                    return (
                        <div key={index} className="col-4 d-flex justify-content-center mt-3">
                            <CardProduct id={product.id} name={product.name} price={product.price} description={product.description} selectedEditProduct={selectedEditProduct} />
                        </div>
                    )
                }
                )}
            </div>
        </div>
    );
}