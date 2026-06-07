function Testimonials() {
  const reviews = [
    {
      name: "Sarah Johnson",
      review:
        "Absolutely loved the product quality and delivery speed.",
    },
    {
      name: "Michael Brown",
      review:
        "One of the most premium shopping experiences online.",
    },
    {
      name: "Emma Wilson",
      review:
        "Beautiful design and excellent customer support.",
    },
  ];

  return (
    <section className="section">
      <h2>What Our Customers Say</h2>

      <div className="testimonial-grid">
        {reviews.map((item, index) => (
          <div key={index} className="testimonial-card">
            <p>"{item.review}"</p>
            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
