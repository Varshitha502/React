import React from "react";
import "./ProductCard.css"

function ProductCard({product,price}){
    return (
        <div className="card">
            <h3>Product name:{product}</h3>
            <p>price:120{price}</p>
        </div>
    )
}
export default ProductCard;