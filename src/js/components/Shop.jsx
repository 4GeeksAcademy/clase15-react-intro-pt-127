import { useEffect, useState } from "react";
import CardProduct from "./CardProduct";
import ProductForm from "./ProductForm";

const productsList = [
    { name: "camiseta", price: 10, description: "camiseta de algodón" },
    { name: "pantalón", price: 25, description: "pantalón de denim" },
    { name: "zapatos", price: 45, description: "zapatos deportivos" },
    { name: "gorra", price: 15, description: "gorra de algodón" }
]

export default function Shop() {


    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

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

    if (loading) {
        console.log("ENTRAMOSSS")
        return (<p>
            CARGANDO DATOS.....
        </p>)
    }

    return (
        <div className="container-fluid">
            <h1>Tienda</h1>

            <ProductForm addNewProduct={addNewProduct} />

            <div className="row">

                {products.map((product, index) => {
                    return (
                        <div key={index} className="col-4 d-flex justify-content-center mt-3">
                            <CardProduct name={product.name} price={product.price} description={product.description} />
                        </div>
                    )
                }
                )}
            </div>
        </div>
    );
}