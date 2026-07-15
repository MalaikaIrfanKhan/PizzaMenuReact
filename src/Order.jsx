// import { useState, useEffect } from "react";
// import Pizza from "./Pizza";
// import Cart from "./Cart";

// // feel free to change en-US / USD to your locale
// const intl = new Intl.NumberFormat("en-US", {
//   style: "currency",
//   currency: "USD",
// });

// export default function Order() {
//   const [pizzaType, setPizzaType] = useState("pepperoni");
//   const [pizzaSize, setPizzaSize] = useState("M");
//   const [pizzaTypes, setPizzaTypes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Added cart state
//   const [cart, setCart] = useState([]);

//   let price, selectedPizza;

//   if (!loading) {
//     selectedPizza = pizzaTypes.find((pizza) => pizzaType === pizza.id);
//     price = intl.format(
//       selectedPizza.sizes ? selectedPizza.sizes[pizzaSize] : ""
//     );
//   }

//   useEffect(() => {
//     fetchPizzaTypes();
//   }, []);

//   async function fetchPizzaTypes() {
//     const pizzasRes = await fetch("/api/pizzas");
//     const pizzasJson = await pizzasRes.json();
//     setPizzaTypes(pizzasJson);
//     setLoading(false);
//   }

//   return (
//     <div className="order">
//       <h2>Create Order</h2>

//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           setCart([
//             ...cart,
//             {
//               pizza: selectedPizza,
//               size: pizzaSize,
//               price,
//             },
//           ]);
//         }}
//       >
//         <div>
//           <div>
//             <label htmlFor="pizza-type">Pizza Type</label>
//             <select
//               name="pizza-type"
//               value={pizzaType}
//               onChange={(e) => setPizzaType(e.target.value)}
//             >
//               {pizzaTypes.map((pizza) => (
//                 <option key={pizza.id} value={pizza.id}>
//                   {pizza.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label htmlFor="pizza-size">Pizza Size</label>

//             <div>
//               <span>
//                 <input
//                   type="radio"
//                   name="pizza-size"
//                   value="S"
//                   id="pizza-s"
//                   checked={pizzaSize === "S"}
//                   onChange={(e) => setPizzaSize(e.target.value)}
//                 />
//                 <label htmlFor="pizza-s">Small</label>
//               </span>

//               <span>
//                 <input
//                   type="radio"
//                   name="pizza-size"
//                   value="M"
//                   id="pizza-m"
//                   checked={pizzaSize === "M"}
//                   onChange={(e) => setPizzaSize(e.target.value)}
//                 />
//                 <label htmlFor="pizza-m">Medium</label>
//               </span>

//               <span>
//                 <input
//                   type="radio"
//                   name="pizza-size"
//                   value="L"
//                   id="pizza-l"
//                   checked={pizzaSize === "L"}
//                   onChange={(e) => setPizzaSize(e.target.value)}
//                 />
//                 <label htmlFor="pizza-l">Large</label>
//               </span>
//             </div>
//           </div>

//           <button type="submit">Add to Cart</button>
//         </div>

//         {loading ? (
//           <h3>LOADING …</h3>
//         ) : (
//           <div className="order-pizza">
//             <Pizza
//               name={selectedPizza.name}
//               description={selectedPizza.description}
//               image={selectedPizza.image}
//             />
//             <p>{price}</p>
//           </div>
//         )}
//       </form>

//       {/* Added Cart component */}
//       {loading ? <h2>LOADING …</h2> : <Cart cart={cart} />}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import Pizza from "./Pizza";
import Cart from "./Cart";

// feel free to change en-US / USD to your locale
const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Order() {
  const [pizzaType, setPizzaType] = useState("pepperoni");
  const [pizzaSize, setPizzaSize] = useState("M");
  const [pizzaTypes, setPizzaTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cart state
  const [cart, setCart] = useState([]);

  let price, selectedPizza;

  if (!loading) {
    selectedPizza = pizzaTypes.find((pizza) => pizza.id === pizzaType);
    price = intl.format(selectedPizza.sizes[pizzaSize]);
  }

  useEffect(() => {
    fetchPizzaTypes();
  }, []);

  async function fetchPizzaTypes() {
    const pizzasRes = await fetch("/api/pizzas");
    const pizzasJson = await pizzasRes.json();

    setPizzaTypes(pizzasJson);
    setLoading(false);
  }

  // Checkout function
  async function checkout() {
    setLoading(true);

    await fetch("/api/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cart,
      }),
    });

    setCart([]);
    setLoading(false);
  }

  return (
    <div className="order">
      <h2>Create Order</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          setCart([
            ...cart,
            {
              pizza: selectedPizza,
              size: pizzaSize,
              price,
            },
          ]);
        }}
      >
        <div>
          <div>
            <label htmlFor="pizza-type">Pizza Type</label>

            <select
              name="pizza-type"
              id="pizza-type"
              value={pizzaType}
              onChange={(e) => setPizzaType(e.target.value)}
            >
              {pizzaTypes.map((pizza) => (
                <option key={pizza.id} value={pizza.id}>
                  {pizza.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Pizza Size</label>

            <div>
              <span>
                <input
                  id="pizza-s"
                  type="radio"
                  name="pizza-size"
                  value="S"
                  checked={pizzaSize === "S"}
                  onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-s">Small</label>
              </span>

              <span>
                <input
                  id="pizza-m"
                  type="radio"
                  name="pizza-size"
                  value="M"
                  checked={pizzaSize === "M"}
                  onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-m">Medium</label>
              </span>

              <span>
                <input
                  id="pizza-l"
                  type="radio"
                  name="pizza-size"
                  value="L"
                  checked={pizzaSize === "L"}
                  onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-l">Large</label>
              </span>
            </div>
          </div>

          <button type="submit">Add to Cart</button>
        </div>

        {loading ? (
          <h3>LOADING...</h3>
        ) : (
          <div className="order-pizza">
            <Pizza
              name={selectedPizza.name}
              description={selectedPizza.description}
              image={selectedPizza.image}
            />
            <p>{price}</p>
          </div>
        )}
      </form>

      {loading ? (
        <h2>LOADING...</h2>
      ) : (
        <Cart cart={cart} checkout={checkout} />
      )}
    </div>
  );
}