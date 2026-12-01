import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Products() {
  let [products, setProducts] = useState([]);
  let navigate = useNavigate();

  async function getData() {
    let res = await axios.get("https://fakestoreapi.com/products");
    setProducts(res.data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <div id="heading">
        <h3>Producst</h3>
      </div>
      <div id="productGrid">
        {products.map((e) => (
          <Link key={e.id} to={`/details/${e.id}`}>

            <div className="productCard">
              <img src={e.image} alt="" />
              <h2>{e.title}</h2>
              <h5>{e.category}</h5>
              <p>{e.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
