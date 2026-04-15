import { useEffect, useState } from "react"
import ProductList from "./ProductList"

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategoires] = useState([])
  const [selectedcatgory, setSelectedCatgory] = useState('all')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => {
      setProducts(data)

      const uniqueCategories = [...new Set(data.map(p => p.category))]

      setCategoires(uniqueCategories.sort())
      
    })
  }, [])

  const filteredProduct =
    selectedcatgory === 'all'
    ? products
    : products.filter(p => p.category === selectedcatgory)

    console.log(filteredProduct)

  return (
    <div>
      <h1>Product Fetch & Filter</h1>
      <hr />
      <h3>Current Category : {selectedcatgory}, Amount : {filteredProduct.length}</h3>
      <div>
        {categories.map((cat, index) => (
          <button key={index} onClick = {() => setSelectedCatgory(cat)}>
            {cat}
          </button>
        ))}
        <button onClick = {() => setSelectedCatgory('all')}>Show all products</button>
        <hr />
      </div>
      <ProductList products={filteredProduct} />
    </div>
  )
}

export default App
