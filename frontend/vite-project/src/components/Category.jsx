import React from 'react'
const sampleCategories = [
  { 
    id: "c-1", 
    name: "Categ 1",
    image: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-2", 
    name: "Categ 2",
    image: "https://images.unsplash.com/photo-1606788075761-124becd2f4ff?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-3", 
    name: "Catego 3",
    image: "https://images.unsplash.com/photo-1604908176997-125f2d7f8b6f?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-4", 
    name: "Category 4",
    image: "https://images.unsplash.com/photo-1615486367985-6e5b9b2e4cbe?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-5", 
    name: "Cate 5",
    image: "https://images.unsplash.com/photo-1592928303787-6a1e476d5e83?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-6", 
    name: "Category 6",
    image: "https://images.unsplash.com/photo-1623260977427-f58c7b0cf9c4?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-7", 
    name: "Catego 7",
    image: "https://images.unsplash.com/photo-1625246558096-3d6f0ddfc8fd?q=80&w=600&auto=format&fit=crop"
  },
  { 
    id: "c-8", 
    name: "Category 8",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d3a?q=80&w=600&auto=format&fit=crop"
  },
];
const Category = () => {
    return (
        <>
            <div className="category">
                <p className="category-main">Our Native Organic Groceries</p>
                <p className="category-descrip">
                    Food that's healthier for you and India's villages
                </p>
                <div className="category-list">
                    {sampleCategories.map((cat) => (
                        <div key={cat.id} className="category-list-li">
                            <img src={cat.image} alt={cat.name} className="category-img" />
                            <p>{cat.name}</p>
                        </div>
                    ))}
                </div>
                <button className="category-shop">Shop Now</button>
            </div>
        </>
    )
}

export default Category