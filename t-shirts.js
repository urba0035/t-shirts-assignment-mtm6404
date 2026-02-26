const tshirts = [
  {
    title: 'Blue T-Shirt',
    image: 'blue-t-shirt.jpg',
    price: 7.99,
    stock: 4,
    quantity: 1
  },
  {
    title: 'Bright Purple T-Shirt',
    image: 'bright-purple-t-shirt.jpg',
    price: 5.99,
    stock: 1,
    quantity: 1
  },
  {
    title: 'Cobalt Blue T-Shirt',
    image: 'cobalt-blue-t-shirt.jpg',
    price: 9.99,
    stock: 5,
    quantity: 1
  },
  {
    title: 'Green T-Shirt',
    image: 'green-t-shirt.jpg',
    price: 6.99,
    stock: 0,
    quantity: 1
  },
  {
    title: 'Grey T-Shirt',
    image: 'blue-t-shirt.jpg',
    price: 4.99,
    stock: 2,
    quantity: 1
  },
  {
    title: 'Light Green T-Shirt',
    image: 'light-green-t-shirt.jpg',
    price: 7.99,
    stock: 4,
    quantity: 1
  },
  {
    title: 'Purple T-Shirt',
    image: 'purple-t-shirt.jpg',
    price: 7.99,
    stock: 0,
    quantity: 1
  },
  {
    title: 'Red T-Shirt',
    image: 'red-t-shirt.jpg',
    price: 6.99,
    stock: 3,
    quantity: 1
  },
  {
    title: 'Teal T-Shirt',
    image: 'teal-t-shirt.jpg',
    price: 7.99,
    stock: 2,
    quantity: 1
  }
]

const { useState } = React;

function App() {

    const [items, setItems] = useState(tshirts); // stores shirts

    const handleChange = (i, val) => {
        const copy = [...items];
        copy[i].quantity = parseInt(val); // updates qty
        setItems(copy);
    };

    const handleBuy = (i) => {
        const copy = [...items];
        copy[i].stock -= copy[i].quantity; // reduces stock
        copy[i].quantity = 1; // resets qty
        setItems(copy);
    };

    return (
        <div>
            <h1>T-Shirts</h1>
            {items.map((s, i) => (
                <div key={i}>

                    <h3>{s.title}</h3>
                    <img src={s.image} alt={s.title} width="150" />
                    <p>${s.price}</p>
                    <p>{s.stock > 0 ? `Stock: ${s.stock}` : "Out of Stock"}</p>

                    {s.stock > 0 && (
                        <>
                            <select value={s.quantity} onChange={e => handleChange(i, e.target.value)}>
                                {[...Array(s.stock)].map((_, j) => <option key={j} value={j+1}>{j+1}</option>)}
                            </select>
                            <button onClick={() => handleBuy(i)}>Buy</button>
                        </>
                    )}

                </div>
            ))}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);