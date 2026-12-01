import React,{useState,useEffect} from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Details() {
  let { id } = useParams();

  let [product, setProduct] = useState([]);

  async function getData() {
    let res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setProduct(res.data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
       <div className="productCard">
              <img src={product.image} alt="" />
              <h2>{product.title}</h2>
              <h5>{product.category}</h5>
              <h5>{product.description}</h5>
    
              <p>{product.price}</p>
            </div>
    </div>
  );
}
