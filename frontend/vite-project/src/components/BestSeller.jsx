import React from 'react'



const sampleProducts = [
  {
    id: "p-1",
    name: "Organic Honey - 500g",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?q=80&w=600&auto=format&fit=crop",
    description: "Raw, natural honey sourced from native beekeepers.",
  },
  {
    id: "p-2",
    name: "Cold-Pressed Coconut Oil - 1L",
    price: "₹450",
    image: "https://images.unsplash.com/photo-1605478561077-3bbddc2b3a03?q=80&w=600&auto=format&fit=crop",
    description: "Pure wood-pressed coconut oil for healthy cooking.",
  },
  {
    id: "p-3",
    name: "Organic Basmati Rice - 5kg",
    price: "₹1,200",
    image: "https://images.unsplash.com/photo-1625246333195-b299c24c45ea?q=80&w=600&auto=format&fit=crop",
    description: "Long-grain rice grown sustainably by Indian farmers.",
  },
  {
    id: "p-4",
    name: "Turmeric Powder - 250g",
    price: "₹150",
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
    description: "High-curcumin Lakadong turmeric for immunity boost.",
  },
  {
    id: "p-5",
    name: "Jaggery Powder - 1kg",
    price: "₹180",
    image: "https://images.unsplash.com/photo-1615485291183-d4c22b7f0480?q=80&w=600&auto=format&fit=crop",
    description: "Unrefined natural sweetener, chemical-free.",
  },
  {
    id: "p-6",
    name: "Organic Green Tea - 250g",
    price: "₹350",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop",
    description: "Handpicked tea leaves for a refreshing start.",
  },
];


export const BestSeller = () => {
  return (
    <>
    <div className="products">
          <h2 className="products-title">🌿 Best Sellers</h2>
          <div className="product-grid">
            {sampleProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-img" />
                <h3>{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <p className="product-price">{product.price}</p>
                <button className="product-btn">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
    </>
  )
}
