function ProductItem({ product }){
    return(
        <div style={{border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
        <img src={product.image} alt="Product Image" width="120px"/>
        <p>Titile: {product.title}</p>
        <p>Description: {product.description}</p>
        <p>Price: {product.price}</p>
        </div>
    )
}

export default ProductItem