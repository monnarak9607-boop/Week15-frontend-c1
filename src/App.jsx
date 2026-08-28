import { useState, useEffect } from 'react';

const fetchUsers = async () => {
const res = await fetch(`http://localhost:4000/api/products`);
if(!res.ok) throw new Error('Failed to fetch');
return res.json();
};

function App(){
  const [products, setProducts] = useState([]);

  useEffect(() => {
fetchUsers().then(setProducts).catch(console.error);
  },[]);

  return (
    <div>
 <h1 class="text-3xl font-bold"> รายการสินค้า</h1>
   <div class="space-y-3">
    {
      products.map(p => (
        <div key={p.id}>
          <p>{p.name}</p>
          <p>{p.price}</p>
        </div>
      ))
    }
   </div>
    </div>
  );
}

export default App;