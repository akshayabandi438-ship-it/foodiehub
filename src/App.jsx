// // 
// import { useState } from 'react';
// import './App.css';

// const foodMenu = [
//   // BIRYANI
//   {
//     id: 1, name: 'Chicken Dum Biryani', category: 'Biryani',
//     price: 180, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600',
//     description: 'Traditional aromatic chicken dum biryani.'
//   },
//   {
//     id: 2, name: 'Hyderabadi Biryani', category: 'Biryani',
//     price: 220, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600',
//     description: 'Authentic spicy Hyderabadi biryani.'
//   },
//   {
//     id: 3, name: 'Mutton Biryani', category: 'Biryani',
//     price: 280, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600',
//     description: 'Delicious slow-cooked mutton biryani.'
//   },
//   {
//     id: 4, name: 'Chicken Fry Piece Biryani', category: 'Biryani',
//     price: 240, image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=600',
//     description: 'Spicy chicken fry piece biryani.'
//   },
//   {
//     id: 5, name: 'Veg Biryani', category: 'Biryani',
//     price: 150, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600',
//     description: 'Fresh vegetable biryani with aromatic spices.'
//   },
//   {
//     id: 6, name: 'Egg Biryani', category: 'Biryani',
//     price: 160, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600',
//     description: 'Flavourful biryani served with boiled eggs.'
//   },
//   {
//     id: 7, name: 'Paneer Biryani', category: 'Biryani',
//     price: 190, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600',
//     description: 'Soft paneer pieces cooked with basmati rice.'
//   },

//   // PIZZA
//   {
//     id: 8, name: 'Margherita Pizza', category: 'Pizza',
//     price: 170, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
//     description: 'Classic pizza with cheese and tomato.'
//   },
//   {
//     id: 9, name: 'Farmhouse Pizza', category: 'Pizza',
//     price: 250, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
//     description: 'Loaded with fresh vegetables and cheese.'
//   },
//   {
//     id: 10, name: 'Paneer Tikka Pizza', category: 'Pizza',
//     price: 260, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600',
//     description: 'Spicy paneer tikka with melted cheese.'
//   },
//   {
//     id: 11, name: 'Cheese Burst Pizza', category: 'Pizza',
//     price: 280, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600',
//     description: 'Extra cheese stuffed pizza.'
//   },
//   {
//     id: 12, name: 'Chicken Pizza', category: 'Pizza',
//     price: 290, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600',
//     description: 'Tasty pizza topped with chicken.'
//   },
//   {
//     id: 13, name: 'Mexican Pizza', category: 'Pizza',
//     price: 270, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600',
//     description: 'Mexican-style pizza with spicy toppings.'
//   },

//   // BURGERS
//   {
//     id: 14, name: 'Veg Burger', category: 'Burger',
//     price: 90, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600',
//     description: 'Fresh vegetable burger.'
//   },
//   {
//     id: 15, name: 'Cheese Burger', category: 'Burger',
//     price: 130, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
//     description: 'Burger with delicious melted cheese.'
//   },
//   {
//     id: 16, name: 'Chicken Burger', category: 'Burger',
//     price: 160, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
//     description: 'Crispy chicken burger.'
//   },

//   // STARTERS
//   {
//     id: 17, name: 'Chicken 65', category: 'Starters',
//     price: 160, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600',
//     description: 'Spicy and crispy chicken starter.'
//   },
//   {
//     id: 18, name: 'Paneer Tikka', category: 'Starters',
//     price: 180, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600',
//     description: 'Grilled paneer with Indian spices.'
//   },
//   {
//     id: 19, name: 'French Fries', category: 'Starters',
//     price: 90, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600',
//     description: 'Golden crispy French fries.'
//   },

//   // NOODLES
//   {
//     id: 20, name: 'Veg Noodles', category: 'Noodles',
//     price: 120, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600',
//     description: 'Vegetable noodles with sauces.'
//   },
//   {
//     id: 21, name: 'Chicken Noodles', category: 'Noodles',
//     price: 160, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600',
//     description: 'Chicken noodles with fresh vegetables.'
//   },

//   // PASTA
//   {
//     id: 22, name: 'White Sauce Pasta', category: 'Pasta',
//     price: 180, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600',
//     description: 'Creamy white sauce pasta.'
//   },
//   {
//     id: 23, name: 'Red Sauce Pasta', category: 'Pasta',
//     price: 170, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600',
//     description: 'Italian pasta with tomato sauce.'
//   },

//   // SANDWICH
//   {
//     id: 24, name: 'Veg Sandwich', category: 'Sandwich',
//     price: 100, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
//     description: 'Fresh vegetable sandwich.'
//   },
//   {
//     id: 25, name: 'Cheese Sandwich', category: 'Sandwich',
//     price: 130, image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=600',
//     description: 'Grilled sandwich with cheese.'
//   },

//   // DESSERTS
//   {
//     id: 26, name: 'Chocolate Cake', category: 'Desserts',
//     price: 120, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
//     description: 'Rich chocolate cake.'
//   },
//   {
//     id: 27, name: 'Ice Cream', category: 'Desserts',
//     price: 80, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600',
//     description: 'Delicious creamy ice cream.'
//   }
// ];

// const categories = [
//   'All Foods', 'Biryani', 'Pizza', 'Burger',
//   'Starters', 'Noodles', 'Pasta', 'Sandwich', 'Desserts'
// ];

// function App() {
//   const [hasSignedUp, setHasSignedUp] = useState(false);
//   const [showHome, setShowHome] = useState(false);
//   const [activePage, setActivePage] = useState('home');
//   const [selectedCategory, setSelectedCategory] = useState('All Foods');
//   const [search, setSearch] = useState('');
//   const [cart, setCart] = useState([]);
//   const [selectedFood, setSelectedFood] = useState(null);
//   const [orders, setOrders] = useState([]);

//   // Filter food by category and search
//   const filteredFoods = foodMenu.filter(food => {
//     const categoryMatch =
//       selectedCategory === 'All Foods' ||
//       food.category === selectedCategory;

//     const searchMatch =
//       food.name.toLowerCase().includes(search.toLowerCase());

//     return categoryMatch && searchMatch;
//   });

//   // Total price
//   const total = cart.reduce(
//     (sum, item) => sum + item.price, 0
//   );

//   // Add to cart
//   const addToCart = (food) => {
//     setCart([...cart, food]);
//     alert(food.name + ' added to cart!');
//   };

//   // Fetch orders from Spring Boot
//   const fetchOrders = async () => {
//     try {
//       const response = await fetch(
//         'http://localhost:8083/api/orders'
//       );

//       if (!response.ok) {
//         throw new Error('Unable to fetch orders');
//       }

//       const data = await response.json();
//       setOrders(data);
//       setActivePage('orders');

//     } catch (error) {
//       console.error('Order History Error:', error);
//       alert('Unable to load order history!');
//     }
//   };

//   // Update Order Status
//   const updateOrderStatus = async (orderId, newStatus) => {
//     try {
//       const response = await fetch(
//         `http://localhost:8083/api/orders/${orderId}/status`,
//         {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json'
//           },
//           body: JSON.stringify({
//             status: newStatus
//           })
//         }
//       );

//       if (!response.ok) {
//         throw new Error('Status update failed');
//       }

//       alert('Order status updated successfully!');
//       await fetchOrders();

//     } catch (error) {
//       console.error('Status Update Error:', error);
//       alert('Unable to update order status!');
//     }
//   };

//   // Save orders in MySQL
//   const placeOrder = async () => {
//     if (cart.length === 0) {
//       alert('Please add food to your cart!');
//       return;
//     }

//     try {
//       const responses = await Promise.all(
//         cart.map(item =>
//           fetch('http://localhost:8083/api/orders', {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//               foodName: item.name,
//               price: item.price,
//               quantity: 1
//             })
//           })
//         )
//       );

//       if (responses.some(response => !response.ok)) {
//         throw new Error('Order saving failed');
//       }

//       alert(
//         '🎉 Order Confirmed!\nTotal Amount: ₹' + total +
//         '\nYour order is saved successfully!'
//       );

//       setCart([]);
//       setActivePage('home');

//     } catch (error) {
//       console.error('Order Error:', error);
//       alert('Unable to save order. Please check Spring Boot.');
//     }
//   };

//   // SIGNUP PAGE
//   if (!hasSignedUp) {
//     return (
//       <div className="welcome-page">
//         <h1>🍽️ FoodieHub</h1>
//         <h2>Create Your Account</h2>
//         <p>Sign up to explore delicious food!</p>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             setHasSignedUp(true);
//           }}
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '12px',
//             maxWidth: '350px',
//             margin: '20px auto'
//           }}
//         >
//           <input
//             type="text"
//             placeholder="Enter Full Name"
//             required
//             style={{ padding: '12px' }}
//           />

//           <input
//             type="email"
//             placeholder="Enter Email Address"
//             required
//             style={{ padding: '12px' }}
//           />

//           <input
//             type="tel"
//             placeholder="Enter Mobile Number"
//             pattern="[0-9]{10}"
//             title="Enter a 10-digit mobile number"
//             required
//             style={{ padding: '12px' }}
//           />

//           <input
//             type="password"
//             placeholder="Create Password"
//             minLength="6"
//             required
//             style={{ padding: '12px' }}
//           />

//           <button type="submit">
//             Sign Up →
//           </button>
//         </form>
//       </div>
//     );
//   }

//   // WELCOME PAGE
//   if (!showHome) {
//     return (
//       <div className="welcome-page">
//         <h1>🍽️ FoodieHub</h1>
//         <h2>Welcome to FoodieHub!</h2>
//         <p>Your favourite food, delivered fresh to your door.</p>

//         <button onClick={() => setShowHome(true)}>
//           Explore Now →
//         </button>
//       </div>
//     );
//   }

//   // Reusable food cards
//   const foodCards = (items) => (
//     <div className="food-container">
//       {items.map(food => (
//         <div className="food-card" key={food.id}>
//           <img src={food.image} alt={food.name} />

//           <h3>{food.name}</h3>
//           <p>{food.description}</p>
//           <h3>₹{food.price}</h3>

//           <button onClick={() => setSelectedFood(food)}>
//             View Details
//           </button>

//           <button onClick={() => addToCart(food)}>
//             Add to Cart
//           </button>
//         </div>
//       ))}

//       {items.length === 0 && <p>No food found!</p>}
//     </div>
//   );

//   return (
//     <div className="app">

//       {/* NAVBAR */}
//       <nav className="navbar">
//         <h1>🍽️ FoodieHub</h1>

//         <button onClick={() => setActivePage('home')}>
//           Home
//         </button>

//         <button onClick={() => setActivePage('menu')}>
//           Menu
//         </button>

//         <button onClick={() => setActivePage('cart')}>
//           🛒 Cart ({cart.length})
//         </button>

//         <button onClick={fetchOrders}>
//           📦 My Orders
//         </button>
//       </nav>

//       {/* HOME PAGE */}
//       {activePage === 'home' && (
//         <div className="home-page">

//           <section className="hero">
//             <h2>Delicious Food, Happy Moments!</h2>
//             <p>Discover your favourite food at FoodieHub.</p>

//             <button onClick={() => setActivePage('menu')}>
//               Explore Our Menu →
//             </button>
//           </section>

//           <h2 className="section-title">Popular Categories</h2>

//           <div className="categories">
//             {categories.slice(1).map(category => (
//               <button
//                 key={category}
//                 onClick={() => {
//                   setSelectedCategory(category);
//                   setSearch('');
//                   setActivePage('menu');
//                 }}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           <h2 className="section-title">Our Popular Foods</h2>
//           {foodCards(foodMenu.slice(0, 6))}

//           <button onClick={() => setActivePage('menu')}>
//             View Full Menu →
//           </button>
//         </div>
//       )}

//       {/* MENU PAGE */}
//       {activePage === 'menu' && (
//         <div className="menu-page">

//           <section className="hero">
//             <h2>Our Delicious Menu 🍕</h2>
//             <p>Choose your favourite variety!</p>

//             <input
//               className="search-bar"
//               type="text"
//               placeholder="Search your food..."
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//             />
//           </section>

//           <h2 className="section-title">Choose a Category</h2>

//           <div className="categories">
//             {categories.map(category => (
//               <button
//                 key={category}
//                 className={
//                   selectedCategory === category ? 'active-category' : ''
//                 }
//                 onClick={() => setSelectedCategory(category)}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           <h2 className="section-title">
//             {selectedCategory === 'All Foods'
//               ? 'All Food Varieties'
//               : selectedCategory + ' Varieties'}
//           </h2>

//           {foodCards(filteredFoods)}
//         </div>
//       )}

//       {/* FOOD DETAILS */}
//       {selectedFood && (
//         <div className="food-details">
//           <h2>{selectedFood.name}</h2>

//           <img
//             src={selectedFood.image}
//             alt={selectedFood.name}
//             width="300"
//           />

//           <p>{selectedFood.description}</p>
//           <h3>Price: ₹{selectedFood.price}</h3>

//           <button onClick={() => {
//             addToCart(selectedFood);
//             setSelectedFood(null);
//           }}>
//             Add to Cart
//           </button>

//           <button onClick={() => setSelectedFood(null)}>
//             Close
//           </button>
//         </div>
//       )}

//       {/* CART PAGE */}
//       {activePage === 'cart' && (
//         <div className="cart-page">
//           <h2>🛒 Your Shopping Cart</h2>

//           {cart.length === 0 ? (
//             <p>Your cart is empty!</p>
//           ) : (
//             cart.map((item, index) => (
//               <div className="cart-item" key={index}>
//                 <img src={item.image} alt={item.name} width="100" />

//                 <span>{item.name} - ₹{item.price}</span>

//                 <button onClick={() =>
//                   setCart(cart.filter((_, i) => i !== index))
//                 }>
//                   Remove
//                 </button>
//               </div>
//             ))
//           )}

//           <h3>Total Amount: ₹{total}</h3>

//           <button onClick={placeOrder}>
//             Place Order
//           </button>

//           <button onClick={() => setActivePage('menu')}>
//             Continue Shopping
//           </button>
//         </div>
//       )}

//       {/* MY ORDERS PAGE */}
//       {activePage === 'orders' && (
//         <div className="order-history">
//           <h2>📦 My Orders</h2>
//           <p>View all your previous food orders here.</p>

//           {orders.length === 0 ? (
//             <p>No orders found! Start ordering your favourite food.</p>
//           ) : (
//             orders.map((order) => (
//               <div className="order-card" key={order.id}>
//                 <h3>🎉 Order #{order.id}</h3>
//                 <p>Food: {order.foodName}</p>
//                 <p>Price: ₹{order.price}</p>
//                 <p>Quantity: {order.quantity}</p>

//                 <p>
//                   Status: <strong>{order.status || 'Order Placed'}</strong>
//                 </p>

//                 <label>Update Order Status: </label>

//                 <select
//                   defaultValue={order.status || 'Order Placed'}
//                   onChange={(e) => {
//                     updateOrderStatus(order.id, e.target.value);
//                   }}
//                 >
//                   <option value="Order Placed">Order Placed</option>
//                   <option value="Preparing">Preparing</option>
//                   <option value="Out for Delivery">Out for Delivery</option>
//                   <option value="Delivered">Delivered</option>
//                 </select>
//               </div>
//             ))
//           )}

//           <button onClick={fetchOrders}>
//             Refresh Orders
//           </button>

//           <button onClick={() => setActivePage('menu')}>
//             Order More Food
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

// import { useState } from 'react';
// import './App.css';
// import AdminDashboard from './AdminDashboard';

// const foodMenu = [
//   // BIRYANI
//   { id: 1, name: 'Chicken Dum Biryani', category: 'Biryani', price: 180, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600', description: 'Traditional aromatic chicken dum biryani.' },
//   { id: 2, name: 'Hyderabadi Biryani', category: 'Biryani', price: 220, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600', description: 'Authentic spicy Hyderabadi biryani.' },
//   { id: 3, name: 'Mutton Biryani', category: 'Biryani', price: 280, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600', description: 'Delicious slow-cooked mutton biryani.' },
//   { id: 4, name: 'Chicken Fry Piece Biryani', category: 'Biryani', price: 240, image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=600', description: 'Spicy chicken fry piece biryani.' },
//   { id: 5, name: 'Veg Biryani', category: 'Biryani', price: 150, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600', description: 'Fresh vegetable biryani with aromatic spices.' },
//   { id: 6, name: 'Egg Biryani', category: 'Biryani', price: 160, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600', description: 'Flavourful biryani served with boiled eggs.' },
//   { id: 7, name: 'Paneer Biryani', category: 'Biryani', price: 190, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600', description: 'Soft paneer pieces cooked with basmati rice.' },

//   // PIZZA
//   { id: 8, name: 'Margherita Pizza', category: 'Pizza', price: 170, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600', description: 'Classic pizza with cheese and tomato.' },
//   { id: 9, name: 'Farmhouse Pizza', category: 'Pizza', price: 250, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', description: 'Loaded with fresh vegetables and cheese.' },
//   { id: 10, name: 'Paneer Tikka Pizza', category: 'Pizza', price: 260, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600', description: 'Spicy paneer tikka with melted cheese.' },
//   { id: 11, name: 'Cheese Burst Pizza', category: 'Pizza', price: 280, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600', description: 'Extra cheese stuffed pizza.' },
//   { id: 12, name: 'Chicken Pizza', category: 'Pizza', price: 290, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600', description: 'Tasty pizza topped with chicken.' },
//   { id: 13, name: 'Mexican Pizza', category: 'Pizza', price: 270, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600', description: 'Mexican-style pizza with spicy toppings.' },

//   // BURGERS
//   { id: 14, name: 'Veg Burger', category: 'Burger', price: 90, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600', description: 'Fresh vegetable burger.' },
//   { id: 15, name: 'Cheese Burger', category: 'Burger', price: 130, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', description: 'Burger with delicious melted cheese.' },
//   { id: 16, name: 'Chicken Burger', category: 'Burger', price: 160, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', description: 'Crispy chicken burger.' },

//   // STARTERS
//   { id: 17, name: 'Chicken 65', category: 'Starters', price: 160, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600', description: 'Spicy and crispy chicken starter.' },
//   { id: 18, name: 'Paneer Tikka', category: 'Starters', price: 180, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600', description: 'Grilled paneer with Indian spices.' },
//   { id: 19, name: 'French Fries', category: 'Starters', price: 90, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600', description: 'Golden crispy French fries.' },

//   // NOODLES
//   { id: 20, name: 'Veg Noodles', category: 'Noodles', price: 120, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600', description: 'Vegetable noodles with sauces.' },
//   { id: 21, name: 'Chicken Noodles', category: 'Noodles', price: 160, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600', description: 'Chicken noodles with fresh vegetables.' },

//   // PASTA
//   { id: 22, name: 'White Sauce Pasta', category: 'Pasta', price: 180, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600', description: 'Creamy white sauce pasta.' },
//   { id: 23, name: 'Red Sauce Pasta', category: 'Pasta', price: 170, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600', description: 'Italian pasta with tomato sauce.' },

//   // SANDWICH
//   { id: 24, name: 'Veg Sandwich', category: 'Sandwich', price: 100, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600', description: 'Fresh vegetable sandwich.' },
//   { id: 25, name: 'Cheese Sandwich', category: 'Sandwich', price: 130, image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=600', description: 'Grilled sandwich with cheese.' },

//   // DESSERTS
//   { id: 26, name: 'Chocolate Cake', category: 'Desserts', price: 120, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', description: 'Rich chocolate cake.' },
//   { id: 27, name: 'Ice Cream', category: 'Desserts', price: 80, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', description: 'Delicious creamy ice cream.' }
// ];

// const categories = [
//   'All Foods', 'Biryani', 'Pizza', 'Burger',
//   'Starters', 'Noodles', 'Pasta', 'Sandwich', 'Desserts'
// ];

// function App() {
//   const [hasSignedUp, setHasSignedUp] = useState(false);
//   const [showHome, setShowHome] = useState(false);
//   const [activePage, setActivePage] = useState('home');
//   const [selectedCategory, setSelectedCategory] = useState('All Foods');
//   const [search, setSearch] = useState('');
//   const [cart, setCart] = useState([]);
//   const [selectedFood, setSelectedFood] = useState(null);
//   const [orders, setOrders] = useState([]);

//   // Payment and ratings
//   const [paymentMethod, setPaymentMethod] = useState('UPI');
//   const [ratings, setRatings] = useState({});

//   const filteredFoods = foodMenu.filter(food => {
//     const categoryMatch =
//       selectedCategory === 'All Foods' ||
//       food.category === selectedCategory;

//     const searchMatch =
//       food.name.toLowerCase().includes(search.toLowerCase());

//     return categoryMatch && searchMatch;
//   });

//   const total = cart.reduce(
//     (sum, item) => sum + item.price, 0
//   );

//   const addToCart = (food) => {
//     setCart([...cart, food]);
//     alert(food.name + ' added to cart!');
//   };

//   // Fetch orders from Spring Boot
//   const fetchOrders = async () => {
//     try {
//       const response = await fetch(
//         'http://localhost:8083/api/orders'
//       );

//       if (!response.ok) {
//         throw new Error('Unable to fetch orders');
//       }

//       const data = await response.json();
//       setOrders(data);
//       setActivePage('orders');

//     } catch (error) {
//       console.error('Order History Error:', error);
//       alert('Unable to load order history!');
//     }
//   };

//   // Update order status
//   const updateOrderStatus = async (orderId, newStatus) => {
//     try {
//       const response = await fetch(
//         `http://localhost:8083/api/orders/${orderId}/status`,
//         {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json'
//           },
//           body: JSON.stringify({
//             status: newStatus
//           })
//         }
//       );

//       if (!response.ok) {
//         throw new Error('Status update failed');
//       }

//       alert('Order status updated successfully!');
//       await fetchOrders();

//     } catch (error) {
//       console.error('Status Update Error:', error);
//       alert('Unable to update order status!');
//     }
//   };

//   // Save orders in MySQL
//   const placeOrder = async () => {
//     if (cart.length === 0) {
//       alert('Please add food to your cart!');
//       return;
//     }

//     try {
//       const responses = await Promise.all(
//         cart.map(item =>
//           fetch('http://localhost:8083/api/orders', {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//               foodName: item.name,
//               price: item.price,
//               quantity: 1
//             })
//           })
//         )
//       );

//       if (responses.some(response => !response.ok)) {
//         throw new Error('Order saving failed');
//       }

//       alert(
//         '🎉 Order Confirmed!\n' +
//         'Total Amount: ₹' + total +
//         '\nPayment Method: ' + paymentMethod +
//         '\nYour order is saved successfully!'
//       );

//       setCart([]);
//       setPaymentMethod('UPI');
//       setActivePage('home');

//     } catch (error) {
//       console.error('Order Error:', error);
//       alert('Unable to save order. Please check Spring Boot.');
//     }
//   };

//   // Signup page - Create Password removed
//   if (!hasSignedUp) {
//     return (
//       <div className="welcome-page">
//         <h1>🍽️ FoodieHub</h1>
//         <h2>Create Your Account</h2>
//         <p>Sign up to explore delicious food!</p>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             setHasSignedUp(true);
//           }}
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '12px',
//             maxWidth: '350px',
//             margin: '20px auto'
//           }}
//         >
//           <input
//             type="text"
//             placeholder="Enter Full Name"
//             required
//             style={{ padding: '12px' }}
//           />

//           <input
//             type="email"
//             placeholder="Enter Email Address"
//             required
//             style={{ padding: '12px' }}
//           />

//           <input
//             type="tel"
//             placeholder="Enter Mobile Number"
//             pattern="[0-9]{10}"
//             title="Enter a 10-digit mobile number"
//             required
//             style={{ padding: '12px' }}
//           />

//           <button type="submit">
//             Sign Up →
//           </button>
//         </form>
//       </div>
//     );
//   }

//   // Welcome page
//   if (!showHome) {
//     return (
//       <div className="welcome-page">
//         <h1>🍽️ FoodieHub</h1>
//         <h2>Welcome to FoodieHub!</h2>
//         <p>Your favourite food, delivered fresh to your door.</p>

//         <button onClick={() => setShowHome(true)}>
//           Explore Now →
//         </button>
//       </div>
//     );
//   }

//   // Reusable food cards
//   const foodCards = (items) => (
//     <div className="food-container">
//       {items.map(food => (
//         <div className="food-card" key={food.id}>
//           <img src={food.image} alt={food.name} />
//           <h3>{food.name}</h3>
//           <p>{food.description}</p>
//           <h3>₹{food.price}</h3>

//           <button onClick={() => setSelectedFood(food)}>
//             View Details
//           </button>

//           <button onClick={() => addToCart(food)}>
//             Add to Cart
//           </button>
//         </div>
//       ))}

//       {items.length === 0 && <p>No food found!</p>}
//     </div>
//   );

//   return (
//     <div className="app">

//       {/* NAVBAR */}
//       <nav className="navbar">
//         <h1>🍽️ FoodieHub</h1>

//         <button onClick={() => setActivePage('home')}>
//           Home
//         </button>

//         <button onClick={() => setActivePage('menu')}>
//           Menu
//         </button>

//         <button onClick={() => setActivePage('cart')}>
//           🛒 Cart ({cart.length})
//         </button>

//         {/* <button onClick={fetchOrders}>
//           📦 My Orders
//         </button>
//         <button onClick={() => setActivePage('admin')}>
//       ⚙️ Admin
//     </button> */}
//     <button onClick={() => setActivePage('orders')}>
//   My Orders
// </button>

// <button onClick={() => setActivePage('admin')}>
//   ⚙️ Admin
// </button>
//       </nav>

//       {/* HOME PAGE */}
//       {activePage === 'home' && (
//         <div className="home-page">
//           <section className="hero">
//             <h2>Delicious Food, Happy Moments!</h2>
//             <p>Discover your favourite food at FoodieHub.</p>

//             <button onClick={() => setActivePage('menu')}>
//               Explore Our Menu →
//             </button>
//           </section>

//           <h2 className="section-title">Popular Categories</h2>

//           <div className="categories">
//             {categories.slice(1).map(category => (
//               <button
//                 key={category}
//                 onClick={() => {
//                   setSelectedCategory(category);
//                   setSearch('');
//                   setActivePage('menu');
//                 }}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           <h2 className="section-title">Our Popular Foods</h2>
//           {foodCards(foodMenu.slice(0, 6))}

//           <button onClick={() => setActivePage('menu')}>
//             View Full Menu →
//           </button>
//         </div>
//       )}

//       {/* MENU PAGE */}
//       {activePage === 'menu' && (
//         <div className="menu-page">
//           <section className="hero">
//             <h2>Our Delicious Menu 🍕</h2>
//             <p>Choose your favourite variety!</p>

//             <input
//               className="search-bar"
//               type="text"
//               placeholder="Search your food..."
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//             />
//           </section>

//           <h2 className="section-title">Choose a Category</h2>

//           <div className="categories">
//             {categories.map(category => (
//               <button
//                 key={category}
//                 className={
//                   selectedCategory === category ? 'active-category' : ''
//                 }
//                 onClick={() => setSelectedCategory(category)}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>

//           <h2 className="section-title">
//             {selectedCategory === 'All Foods'
//               ? 'All Food Varieties'
//               : selectedCategory + ' Varieties'}
//           </h2>

//           {foodCards(filteredFoods)}
//         </div>
//       )}

//       {/* FOOD DETAILS */}
//       {selectedFood && (
//         <div className="food-details">
//           <h2>{selectedFood.name}</h2>

//           <img
//             src={selectedFood.image}
//             alt={selectedFood.name}
//             width="300"
//           />

//           <p>{selectedFood.description}</p>
//           <h3>Price: ₹{selectedFood.price}</h3>

//           <button onClick={() => {
//             addToCart(selectedFood);
//             setSelectedFood(null);
//           }}>
//             Add to Cart
//           </button>

//           <button onClick={() => setSelectedFood(null)}>
//             Close
//           </button>
//         </div>
//       )}

//       {/* CART PAGE WITH PAYMENT DETAILS */}
//       {activePage === 'cart' && (
//         <div className="cart-page">
//           <h2>🛒 Your Shopping Cart</h2>

//           {cart.length === 0 ? (
//             <p>Your cart is empty!</p>
//           ) : (
//             cart.map((item, index) => (
//               <div className="cart-item" key={index}>
//                 <img src={item.image} alt={item.name} width="100" />

//                 <span>{item.name} - ₹{item.price}</span>

//                 <button onClick={() =>
//                   setCart(cart.filter((_, i) => i !== index))
//                 }>
//                   Remove
//                 </button>
//               </div>
//             ))
//           )}

//           <h3>Total Amount: ₹{total}</h3>

//           {cart.length > 0 && (
//             <div style={{
//               margin: '20px 0',
//               padding: '15px',
//               border: '1px solid #ddd',
//               borderRadius: '10px'
//             }}>
//               <h2>💳 Payment Details</h2>
//               <p>Select your payment method:</p>

//               <div style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: '12px',
//                 alignItems: 'flex-start'
//               }}>
//                 <label>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="UPI"
//                     checked={paymentMethod === 'UPI'}
//                     onChange={e => setPaymentMethod(e.target.value)}
//                   />
//                   {' '}UPI Payment
//                 </label>

//                 <label>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="Credit/Debit Card"
//                     checked={paymentMethod === 'Credit/Debit Card'}
//                     onChange={e => setPaymentMethod(e.target.value)}
//                   />
//                   {' '}Credit / Debit Card
//                 </label>

//                 <label>
//                   <input
//                     type="radio"
//                     name="payment"
//                     value="Cash on Delivery"
//                     checked={paymentMethod === 'Cash on Delivery'}
//                     onChange={e => setPaymentMethod(e.target.value)}
//                   />
//                   {' '}Cash on Delivery
//                 </label>
//               </div>

//               <hr />

//               <h3>Order Summary</h3>
//               <p>Number of items: {cart.length}</p>
//               <p>Total to pay: ₹{total}</p>
//               <p>Selected payment: <strong>{paymentMethod}</strong></p>

//               <p style={{ fontSize: '13px' }}>
//                 Demo payment selection only. No actual payment is processed.
//               </p>
//             </div>
//           )}

//           <button onClick={placeOrder} disabled={cart.length === 0}>
//             Place Order
//           </button>

//           <button onClick={() => setActivePage('menu')}>
//             Continue Shopping
//           </button>
//         </div>
//       )}

//       {/* MY ORDERS PAGE WITH CUSTOMER RATING */}
//       {activePage === 'orders' && (
//         <div className="order-history">
//           <h2>📦 My Orders</h2>
//           <p>View all your previous food orders here.</p>

//           {orders.length === 0 ? (
//             <p>No orders found! Start ordering your favourite food.</p>
//           ) : (
//             orders.map((order) => (
//               <div className="order-card" key={order.id}>
//                 <h3>🎉 Order #{order.id}</h3>
//                 <p>Food: {order.foodName}</p>
//                 <p>Price: ₹{order.price}</p>
//                 <p>Quantity: {order.quantity}</p>

//                 <p>
//                   Status: <strong>{order.status || 'Order Placed'}</strong>
//                 </p>

//                 <label>Update Order Status: </label>

//                 <select
//                   value={order.status || 'Order Placed'}
//                   onChange={(e) =>
//                     updateOrderStatus(order.id, e.target.value)
//                   }
//                 >
//                   <option value="Order Placed">Order Placed</option>
//                   <option value="Preparing">Preparing</option>
//                   <option value="Out for Delivery">Out for Delivery</option>
//                   <option value="Delivered">Delivered</option>
//                 </select>

//                 {/* RATING SHOWN ONLY AFTER DELIVERY */}
//                 {order.status === 'Delivered' && (
//                   <div style={{
//                     marginTop: '15px',
//                     padding: '12px',
//                     border: '1px solid #ddd',
//                     borderRadius: '10px'
//                   }}>
//                     <h3>⭐ Rate Your Food</h3>
//                     <p>How was your order?</p>

//                     <div style={{
//                       display: 'flex',
//                       gap: '8px',
//                       flexWrap: 'wrap'
//                     }}>
//                       {[1, 2, 3, 4, 5].map(star => (
//                         <button
//                           key={star}
//                           type="button"
//                           onClick={() =>
//                             setRatings({
//                               ...ratings,
//                               [order.id]: star
//                             })
//                           }
//                           style={{
//                             fontSize: '25px',
//                             border: 'none',
//                             background: 'transparent',
//                             cursor: 'pointer',
//                             padding: '3px',
//                             color: star <= (ratings[order.id] || 0)
//                               ? '#ffb347'
//                               : '#999'
//                           }}
//                         >
//                           ★
//                         </button>
//                       ))}
//                     </div>

//                     {ratings[order.id] ? (
//                       <p>
//                         Thank you! You rated this order {ratings[order.id]} / 5 ⭐
//                       </p>
//                     ) : (
//                       <p>Please select your rating.</p>
//                     )}
//                   </div>
//                 )}
//               </div>
//             ))
//           )}

//           <button onClick={fetchOrders}>
//             Refresh Orders
//           </button>

//           <button onClick={() => setActivePage('menu')}>
//             Order More Food

//           </button>
//         </div>
//         {/* ADMIN DASHBOARD */}
// {activePage === 'admin' && (
//   <AdminDashboard />
// )}
//       )}
//     </div>
//   );
// }

// export default App;

import { useState } from 'react';
import './App.css';
import AdminDashboard from './AdminDashboard';

const foodMenu = [
  // BIRYANI
  { id: 1, name: 'Chicken Dum Biryani', category: 'Biryani', price: 180, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600', description: 'Traditional aromatic chicken dum biryani.' },
  { id: 2, name: 'Hyderabadi Biryani', category: 'Biryani', price: 220, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600', description: 'Authentic spicy Hyderabadi biryani.' },
  { id: 3, name: 'Mutton Biryani', category: 'Biryani', price: 280, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600', description: 'Delicious slow-cooked mutton biryani.' },
  { id: 4, name: 'Chicken Fry Piece Biryani', category: 'Biryani', price: 240, image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=600', description: 'Spicy chicken fry piece biryani.' },
  { id: 5, name: 'Veg Biryani', category: 'Biryani', price: 150, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600', description: 'Fresh vegetable biryani with aromatic spices.' },
  { id: 6, name: 'Egg Biryani', category: 'Biryani', price: 160, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600', description: 'Flavourful biryani served with boiled eggs.' },
  { id: 7, name: 'Paneer Biryani', category: 'Biryani', price: 190, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600', description: 'Soft paneer pieces cooked with basmati rice.' },

  // PIZZA
  { id: 8, name: 'Margherita Pizza', category: 'Pizza', price: 170, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600', description: 'Classic pizza with cheese and tomato.' },
  { id: 9, name: 'Farmhouse Pizza', category: 'Pizza', price: 250, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', description: 'Loaded with fresh vegetables and cheese.' },
  { id: 10, name: 'Paneer Tikka Pizza', category: 'Pizza', price: 260, image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600', description: 'Spicy paneer tikka with melted cheese.' },
  { id: 11, name: 'Cheese Burst Pizza', category: 'Pizza', price: 280, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600', description: 'Extra cheese stuffed pizza.' },
  { id: 12, name: 'Chicken Pizza', category: 'Pizza', price: 290, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600', description: 'Tasty pizza topped with chicken.' },
  { id: 13, name: 'Mexican Pizza', category: 'Pizza', price: 270, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600', description: 'Mexican-style pizza with spicy toppings.' },

  // BURGERS
  { id: 14, name: 'Veg Burger', category: 'Burger', price: 90, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600', description: 'Fresh vegetable burger.' },
  { id: 15, name: 'Cheese Burger', category: 'Burger', price: 130, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', description: 'Burger with delicious melted cheese.' },
  { id: 16, name: 'Chicken Burger', category: 'Burger', price: 160, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', description: 'Crispy chicken burger.' },

  // STARTERS
  { id: 17, name: 'Chicken 65', category: 'Starters', price: 160, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600', description: 'Spicy and crispy chicken starter.' },
  { id: 18, name: 'Paneer Tikka', category: 'Starters', price: 180, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600', description: 'Grilled paneer with Indian spices.' },
  { id: 19, name: 'French Fries', category: 'Starters', price: 90, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600', description: 'Golden crispy French fries.' },

  // NOODLES
  { id: 20, name: 'Veg Noodles', category: 'Noodles', price: 120, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600', description: 'Vegetable noodles with sauces.' },
  { id: 21, name: 'Chicken Noodles', category: 'Noodles', price: 160, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600', description: 'Chicken noodles with fresh vegetables.' },

  // PASTA
  { id: 22, name: 'White Sauce Pasta', category: 'Pasta', price: 180, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600', description: 'Creamy white sauce pasta.' },
  { id: 23, name: 'Red Sauce Pasta', category: 'Pasta', price: 170, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600', description: 'Italian pasta with tomato sauce.' },

  // SANDWICH
  { id: 24, name: 'Veg Sandwich', category: 'Sandwich', price: 100, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600', description: 'Fresh vegetable sandwich.' },
  { id: 25, name: 'Cheese Sandwich', category: 'Sandwich', price: 130, image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=600', description: 'Grilled sandwich with cheese.' },

  // DESSERTS
  { id: 26, name: 'Chocolate Cake', category: 'Desserts', price: 120, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', description: 'Rich chocolate cake.' },
  { id: 27, name: 'Ice Cream', category: 'Desserts', price: 80, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', description: 'Delicious creamy ice cream.' }
];

const categories = [
  'All Foods', 'Biryani', 'Pizza', 'Burger',
  'Starters', 'Noodles', 'Pasta', 'Sandwich', 'Desserts'
];

function App() {
  const [hasSignedUp, setHasSignedUp] = useState(false);
  const [showHome, setShowHome] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All Foods');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [orders, setOrders] = useState([]);

  // Payment and ratings
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [ratings, setRatings] = useState({});

  const filteredFoods = foodMenu.filter(food => {
    const categoryMatch =
      selectedCategory === 'All Foods' ||
      food.category === selectedCategory;

    const searchMatch =
      food.name.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price, 0
  );

  const addToCart = (food) => {
    setCart([...cart, food]);
    alert(food.name + ' added to cart!');
  };

  // Fetch orders from Spring Boot
  const fetchOrders = async () => {
    try {
      const response = await fetch(
        'http://localhost:8083/api/orders'
      );

      if (!response.ok) {
        throw new Error('Unable to fetch orders');
      }

      const data = await response.json();
      setOrders(data);
      setActivePage('orders');

    } catch (error) {
      console.error('Order History Error:', error);
      alert('Unable to load order history!');
    }
  };

  // Update order status
  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:8083/api/orders/${orderId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      if (!response.ok) {
        throw new Error('Status update failed');
      }

      alert('Order status updated successfully!');
      await fetchOrders();

    } catch (error) {
      console.error('Status Update Error:', error);
      alert('Unable to update order status!');
    }
  };

  // Save orders in MySQL
  const placeOrder = async () => {
    if (cart.length === 0) {
      alert('Please add food to your cart!');
      return;
    }

    try {
      const responses = await Promise.all(
        cart.map(item =>
          fetch('http://localhost:8083/api/orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              foodName: item.name,
              price: item.price,
              quantity: 1
            })
          })
        )
      );

      if (responses.some(response => !response.ok)) {
        throw new Error('Order saving failed');
      }

      alert(
        '🎉 Order Confirmed!\n' +
        'Total Amount: ₹' + total +
        '\nPayment Method: ' + paymentMethod +
        '\nYour order is saved successfully!'
      );

      setCart([]);
      setPaymentMethod('UPI');
      setActivePage('home');

    } catch (error) {
      console.error('Order Error:', error);
      alert('Unable to save order. Please check Spring Boot.');
    }
  };

  // Signup page - Create Password removed
  if (!hasSignedUp) {
    return (
      <div className="welcome-page">
        <h1>🍽️ FoodieHub</h1>
        <h2>Create Your Account</h2>
        <p>Sign up to explore delicious food!</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setHasSignedUp(true);
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxWidth: '350px',
            margin: '20px auto'
          }}
        >
          <input
            type="text"
            placeholder="Enter Full Name"
            required
            style={{ padding: '12px' }}
          />

          <input
            type="email"
            placeholder="Enter Email Address"
            required
            style={{ padding: '12px' }}
          />

          <input
            type="tel"
            placeholder="Enter Mobile Number"
            pattern="[0-9]{10}"
            title="Enter a 10-digit mobile number"
            required
            style={{ padding: '12px' }}
          />

          <button type="submit">
            Sign Up →
          </button>
        </form>
      </div>
    );
  }

  // Welcome page
  if (!showHome) {
    return (
      <div className="welcome-page">
        <h1>🍽️ FoodieHub</h1>
        <h2>Welcome to FoodieHub!</h2>
        <p>Your favourite food, delivered fresh to your door.</p>

        <button onClick={() => setShowHome(true)}>
          Explore Now →
        </button>
      </div>
    );
  }

  // Reusable food cards
  const foodCards = (items) => (
    <div className="food-container">
      {items.map(food => (
        <div className="food-card" key={food.id}>
          <img src={food.image} alt={food.name} />
          <h3>{food.name}</h3>
          <p>{food.description}</p>
          <h3>₹{food.price}</h3>

          <button onClick={() => setSelectedFood(food)}>
            View Details
          </button>

          <button onClick={() => addToCart(food)}>
            Add to Cart
          </button>
        </div>
      ))}

      {items.length === 0 && <p>No food found!</p>}
    </div>
  );

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h1>🍽️ FoodieHub</h1>

        <button onClick={() => setActivePage('home')}>
          Home
        </button>

        <button onClick={() => setActivePage('menu')}>
          Menu
        </button>

        <button onClick={() => setActivePage('cart')}>
          🛒 Cart ({cart.length})
        </button>

   <button onClick={fetchOrders}>
  My Orders
</button>

<button onClick={() => setActivePage('admin')}>
  ⚙️ Admin
</button>
      </nav>

      {/* HOME PAGE */}
      {activePage === 'home' && (
        <div className="home-page">
          <section className="hero">
            <h2>Delicious Food, Happy Moments!</h2>
            <p>Discover your favourite food at FoodieHub.</p>

            <button onClick={() => setActivePage('menu')}>
              Explore Our Menu →
            </button>
          </section>

          <h2 className="section-title">Popular Categories</h2>

          <div className="categories">
            {categories.slice(1).map(category => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setSearch('');
                  setActivePage('menu');
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <h2 className="section-title">Our Popular Foods</h2>
          {foodCards(foodMenu.slice(0, 6))}

          <button onClick={() => setActivePage('menu')}>
            View Full Menu →
          </button>
        </div>
      )}

      {/* MENU PAGE */}
      {activePage === 'menu' && (
        <div className="menu-page">
          <section className="hero">
            <h2>Our Delicious Menu 🍕</h2>
            <p>Choose your favourite variety!</p>

            <input
              className="search-bar"
              type="text"
              placeholder="Search your food..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </section>

          <h2 className="section-title">Choose a Category</h2>

          <div className="categories">
            {categories.map(category => (
              <button
                key={category}
                className={
                  selectedCategory === category ? 'active-category' : ''
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <h2 className="section-title">
            {selectedCategory === 'All Foods'
              ? 'All Food Varieties'
              : selectedCategory + ' Varieties'}
          </h2>

          {foodCards(filteredFoods)}
        </div>
      )}

      {/* FOOD DETAILS */}
      {selectedFood && (
        <div className="food-details">
          <h2>{selectedFood.name}</h2>

          <img
            src={selectedFood.image}
            alt={selectedFood.name}
            width="300"
          />

          <p>{selectedFood.description}</p>
          <h3>Price: ₹{selectedFood.price}</h3>

          <button onClick={() => {
            addToCart(selectedFood);
            setSelectedFood(null);
          }}>
            Add to Cart
          </button>

          <button onClick={() => setSelectedFood(null)}>
            Close
          </button>
        </div>
      )}

      {/* CART PAGE WITH PAYMENT DETAILS */}
      {activePage === 'cart' && (
        <div className="cart-page">
          <h2>🛒 Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.name} width="100" />

                <span>{item.name} - ₹{item.price}</span>

                <button onClick={() =>
                  setCart(cart.filter((_, i) => i !== index))
                }>
                  Remove
                </button>
              </div>
            ))
          )}

          <h3>Total Amount: ₹{total}</h3>

          {cart.length > 0 && (
            <div style={{
              margin: '20px 0',
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '10px'
            }}>
              <h2>💳 Payment Details</h2>
              <p>Select your payment method:</p>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                alignItems: 'flex-start'
              }}>
                <label>
                  <input
                    type="radio"
                    name="payment"
                    value="UPI"
                    checked={paymentMethod === 'UPI'}
                    onChange={e => setPaymentMethod(e.target.value)}
                  />
                  {' '}UPI Payment
                </label>

                <label>
                  <input
                    type="radio"
                    name="payment"
                    value="Credit/Debit Card"
                    checked={paymentMethod === 'Credit/Debit Card'}
                    onChange={e => setPaymentMethod(e.target.value)}
                  />
                  {' '}Credit / Debit Card
                </label>

                <label>
                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={paymentMethod === 'Cash on Delivery'}
                    onChange={e => setPaymentMethod(e.target.value)}
                  />
                  {' '}Cash on Delivery
                </label>
              </div>

              <hr />

              <h3>Order Summary</h3>
              <p>Number of items: {cart.length}</p>
              <p>Total to pay: ₹{total}</p>
              <p>Selected payment: <strong>{paymentMethod}</strong></p>

              <p style={{ fontSize: '13px' }}>
                Demo payment selection only. No actual payment is processed.
              </p>
            </div>
          )}

          <button onClick={placeOrder} disabled={cart.length === 0}>
            Place Order
          </button>

          <button onClick={() => setActivePage('menu')}>
            Continue Shopping
          </button>
        </div>
      )}

      {/* MY ORDERS PAGE WITH CUSTOMER RATING */}
      {activePage === 'orders' && (
        <div className="order-history">
          <h2>📦 My Orders</h2>
          <p>View all your previous food orders here.</p>

          {orders.length === 0 ? (
            <p>No orders found! Start ordering your favourite food.</p>
          ) : (
            orders.map((order) => (
              <div className="order-card" key={order.id}>
                <h3>🎉 Order #{order.id}</h3>
                <p>Food: {order.foodName}</p>
                <p>Price: ₹{order.price}</p>
                <p>Quantity: {order.quantity}</p>

                <p>
                  Status: <strong>{order.status || 'Order Placed'}</strong>
                </p>

                <label>Update Order Status: </label>

                <select
                  value={order.status || 'Order Placed'}
                  onChange={(e) =>
                    updateOrderStatus(order.id, e.target.value)
                  }
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>

                {/* RATING SHOWN ONLY AFTER DELIVERY */}
                {order.status === 'Delivered' && (
                  <div style={{
                    marginTop: '15px',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '10px'
                  }}>
                    <h3>⭐ Rate Your Food</h3>
                    <p>How was your order?</p>

                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      flexWrap: 'wrap'
                    }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setRatings({
                              ...ratings,
                              [order.id]: star
                            })
                          }
                          style={{
                            fontSize: '25px',
                            border: 'none',
                            background: 'transparent',
                            cursor: 'pointer',
                            padding: '3px',
                            color: star <= (ratings[order.id] || 0)
                              ? '#ffb347'
                              : '#999'
                          }}
                        >
                          ★
                        </button>
                      ))}
                    </div>

                    {ratings[order.id] ? (
                      <p>
                        Thank you! You rated this order {ratings[order.id]} / 5 ⭐
                      </p>
                    ) : (
                      <p>Please select your rating.</p>
                    )}
                  </div>
                )}
              </div>
            ))
          )}

          <button onClick={fetchOrders}>
            Refresh Orders
          </button>

          <button onClick={() => setActivePage('menu')}>
            Order More Food

          </button>
        </div>
      )}

      {/* ADMIN DASHBOARD */}
      {activePage === 'admin' && (
        <AdminDashboard />
      )}
    </div>
  );
}

export default App;
