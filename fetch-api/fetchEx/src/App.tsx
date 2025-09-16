import { useEffect } from "react";
export default function App() {
  const getAllProduct = async () => {
    try {
      const res = await fetch("http://localhost:8000/product");
      const data = await res.json();
      console.log("Danh sách sản phẩm:", data);
    } catch (error) {
      console.error("Lỗi: ", error);
    }
  };

  useEffect(()=>{
    getAllProduct(); 
  })



  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
    </div>
  )
}