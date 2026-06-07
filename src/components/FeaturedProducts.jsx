function FeaturedProducts() {
  const products = [
    {
      name: "Luxury Jacket",
      price: "$199",
      image: "https://picsum.photos/400/400?1",
    },
    {
      name: "Premium Sneakers",
      price: "$149",
      image: "https://picsum.photos/400/400?2",
    },
    {
      name: "Classic Watch",
      price: "$249",
      image: "https://picsum.photos/400/400?3",
    },
    {
      name: "Leather Bag",
      price: "$179",
      image: "https://picsum.photos/400/400?4",
    },
  ];

  return (
    <section className="section">
      <h2>Featured Products</h2>

      <div className="products-grid">
        {products.map((item, index) => (
          <div key={index} className="product-card">
            <img src={item.image} alt={item.name} />

            <div className="product-info">
              <h3>{item.name}</h3>
              <p>{item.price}</p>

              <button>View Product</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;