import styles from './ProductList.module.css'
import ProductItem from './ProductItem'

function ProductList({ products, addToCart }) {
  return (
    <div className={styles.list}>
      {products.map((p) => (
        <ProductItem key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  )
}

export default ProductList
