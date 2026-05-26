import { useState } from "react";

export default function Store() {

  const products = [

    {
      id:1,
      name:"Gaming Headset",
      price:"$120",
      rating:"⭐ 4.8",
      category:"Gaming",
      image:"https://images.unsplash.com/photo-1612444530582-fc66183b16f0?q=80&w=1000"
    },

    {
      id:2,
      name:"Smart Watch",
      price:"$250",
      rating:"⭐ 4.7",
      category:"Electronics",
      image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000"
    },

    {
      id:3,
      name:"Premium Shoes",
      price:"$180",
      rating:"⭐ 4.9",
      category:"Fashion",
      image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000"
    },

    {
      id:4,
      name:"DSLR Camera",
      price:"$950",
      rating:"⭐ 5.0",
      category:"Photography",
      image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000"
    },

    {
      id:5,
      name:"MacBook Pro",
      price:"$2200",
      rating:"⭐ 4.9",
      category:"Laptop",
      image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1000"
    },

    {
      id:6,
      name:"iPhone Ultra",
      price:"$1600",
      rating:"⭐ 4.8",
      category:"Mobile",
      image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000"
    },

    {
      id:7,
      name:"Luxury Chair",
      price:"$340",
      rating:"⭐ 4.6",
      category:"Furniture",
      image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000"
    },

    {
      id:8,
      name:"Mechanical Keyboard",
      price:"$140",
      rating:"⭐ 4.9",
      category:"Accessories",
      image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000"
    }

  ];

  const [cart,setCart] = useState([]);
  const [wishlist,setWishlist] = useState([]);
  const [showCart,setShowCart] = useState(false);
  const [search,setSearch] = useState("");

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCart = (product) => {

    const exists = cart.find(
      item => item.id === product.id
    );

    if(exists){
      setCart(
        cart.filter(item => item.id !== product.id)
      );
    }else{
      setCart([...cart,product]);
    }
  };

  const toggleWishlist = (product) => {

    const exists = wishlist.find(
      item => item.id === product.id
    );

    if(exists){
      setWishlist(
        wishlist.filter(item => item.id !== product.id)
      );
    }else{
      setWishlist([...wishlist,product]);
    }
  };

  return (

    <div>

      {/* NAVBAR */}

      <div className="navbar">

        <div className="logo">
          E-Commerce Galaxy
        </div>

        <div className="nav-links">

          <button className="nav-btn">
            ❤️ Wishlist
            <span className="badge">
              {wishlist.length}
            </span>
          </button>

          <button
            className="nav-btn"
            onClick={()=>setShowCart(!showCart)}
          >
            🛒 Cart
            <span className="badge">
              {cart.length}
            </span>
          </button>

        </div>

      </div>

      {/* SEARCH */}

      <div
        style={{
          display:"flex",
          justifyContent:"center",
          marginTop:"30px"
        }}
      >

        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          style={{
            width:"400px",
            padding:"15px",
            borderRadius:"15px",
            border:"none",
            outline:"none",
            fontSize:"16px",
            background:"rgba(255,255,255,0.1)",
            color:"white",
            backdropFilter:"blur(10px)"
          }}
        />

      </div>

      {/* PRODUCTS */}

      <div className="products">

        {filteredProducts.map(product=>{

          const inCart = cart.find(
            item => item.id === product.id
          );

          const inWishlist = wishlist.find(
            item => item.id === product.id
          );

          return(

            <div className="card" key={product.id}>

              <img src={product.image} />

              <h2>{product.name}</h2>

              <p className="price">
                {product.price}
              </p>

              <p>{product.rating}</p>

              <p
                style={{
                  color:"#00dbde",
                  marginTop:"5px"
                }}
              >
                {product.category}
              </p>

              <div className="actions">

                <button
                  className="btn cart"
                  onClick={()=>toggleCart(product)}
                >
                  {inCart
                    ? "Remove ❌"
                    : "Add Cart 🛒"}
                </button>

                <button
                  className="btn wishlist"
                  onClick={()=>toggleWishlist(product)}
                >
                  {inWishlist
                    ? "Remove ❤️"
                    : "Wishlist ❤️"}
                </button>

              </div>

            </div>
          );
        })}
      </div>

      {/* SIDEBAR */}

      {showCart && (

        <div className="sidebar">

          <h1>🛒 Your Cart</h1>

          <br />

          {cart.length===0
            ? <p>No items added</p>

            : cart.map(item=>(

              <div
                key={item.id}
                className="glass"
                style={{
                  marginBottom:"20px"
                }}
              >

                <h3>{item.name}</h3>

                <p>{item.price}</p>

                <button
                  className="btn cart"
                  onClick={()=>toggleCart(item)}
                >
                  Remove
                </button>

              </div>
            ))
          }

        </div>
      )}

    </div>
  );
}