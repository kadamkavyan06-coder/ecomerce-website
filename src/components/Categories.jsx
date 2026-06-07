function Categories() {
  const categories = [
    "Men",
    "Women",
    "Shoes",
    "Accessories",
  ];

  return (
    <section className="section">
      <h2>Shop By Category</h2>

      <div className="category-grid">
        {categories.map((item, index) => (
          <div key={index} className="category-card">
            <h3>{item}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;