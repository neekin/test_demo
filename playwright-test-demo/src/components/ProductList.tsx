import { useState, useEffect } from 'react'

interface Product {
  id: number
  name: string
  price: number
  category: string
  inStock: boolean
}

/**
 * Product List Component
 * A complex component suitable for Solution 2: Systematic testing based on code analysis and interaction exploration
 * 
 * Features:
 * - Multiple interaction states (loading, filtering, sorting)
 * - Dynamic content rendering
 * - Complex user interaction flow
 * - Multiple interactive elements
 */
function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Simulate loading product data
  useEffect(() => {
    const mockProducts: Product[] = [
      { id: 1, name: 'MacBook Pro', price: 12999, category: 'Computer', inStock: true },
      { id: 2, name: 'iPhone 15', price: 5999, category: 'Phone', inStock: true },
      { id: 3, name: 'iPad Air', price: 4799, category: 'Tablet', inStock: false },
      { id: 4, name: 'AirPods Pro', price: 1899, category: 'Headphone', inStock: true },
      { id: 5, name: 'Apple Watch', price: 2999, category: 'Watch', inStock: true },
      { id: 6, name: 'Magic Keyboard', price: 1099, category: 'Accessory', inStock: false },
    ]

    setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 500)
  }, [])

  // Filter products
  const filteredProducts = products.filter((product) => {
    if (filter === 'all') return true
    if (filter === 'inStock') return product.inStock
    return product.category === filter
  })

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name)
    }
    return a.price - b.price
  })

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
  }

  const handleCloseDetail = () => {
    setSelectedProduct(null)
  }

  if (loading) {
    return (
      <div className="card" data-testid="product-list">
        <div data-testid="loading-indicator">Loading...</div>
      </div>
    )
  }

  return (
    <div className="card" data-testid="product-list">
      {/* Filter and sort controls */}
      <div className="form-group">
        <label htmlFor="filter">Filter</label>
        <select
          id="filter"
          data-testid="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="inStock">In Stock Only</option>
          <option value="Computer">Computer</option>
          <option value="Phone">Phone</option>
          <option value="Tablet">Tablet</option>
          <option value="Headphone">Headphone</option>
          <option value="Watch">Watch</option>
          <option value="Accessory">Accessory</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="sort">Sort</label>
        <select
          id="sort"
          data-testid="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'name' | 'price')}
        >
          <option value="name">By Name</option>
          <option value="price">By Price</option>
        </select>
      </div>

      {/* Product list */}
      <div data-testid="product-items">
        {sortedProducts.length === 0 ? (
          <p data-testid="no-products">No products found</p>
        ) : (
          sortedProducts.map((product) => (
            <div
              key={product.id}
              className="user-info"
              data-testid={`product-item-${product.id}`}
              onClick={() => handleProductClick(product)}
              style={{ cursor: 'pointer' }}
            >
              <h4>{product.name}</h4>
              <p>Price: ¥{product.price}</p>
              <p>Category: {product.category}</p>
              <p data-testid={`stock-status-${product.id}`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Product details modal */}
      {selectedProduct && (
        <div
          className="success-message"
          data-testid="product-detail"
          style={{ marginTop: '1rem' }}
        >
          <h3>Product Details</h3>
          <p data-testid="detail-name">Name: {selectedProduct.name}</p>
          <p data-testid="detail-price">Price: ¥{selectedProduct.price}</p>
          <p data-testid="detail-category">Category: {selectedProduct.category}</p>
          <p data-testid="detail-stock">
            Stock Status: {selectedProduct.inStock ? 'In Stock' : 'Out of Stock'}
          </p>
          <button onClick={handleCloseDetail} data-testid="close-detail-button">
            Close
          </button>
        </div>
      )}
    </div>
  )
}

export default ProductList
