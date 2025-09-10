import styles from './ProductItem.module.css'

function ProductItem({ product, addToCart }) {
  return (
    <div className={styles.card}>
      <img src={product.img} alt={product.name} className={styles.img} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p className={styles.price}>{product.price}$</p>
      <button onClick={() => addToCart(product)}>Добавить</button>
    </div>
  )
}

export default ProductItem
