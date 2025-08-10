import { useParams, useLocation } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();

  const queryParam = new URLSearchParams(location.search);
  const demo = queryParam.get("demo");

  const products = [
    { id: 1, title: "Sản phẩm 1", des: "Chi tiết sản phẩm 1" },
    { id: 2, title: "Sản phẩm 2", des: "Chi tiết sản phẩm 2" },
    { id: 3, title: "Sản phẩm 3", des: "Chi tiết sản phẩm 3" },
    { id: 4, title: "Sản phẩm 4", des: "Chi tiết sản phẩm 4" },
  ];

  const product = products.find((p) => p.id === Number(id));

  return (
    <div>
      {product ? (
        <>
          <h1>
            {product.title}- Demo: {demo}
          </h1>
          <p>{product.des}</p>
        </>
      ) : (
        <h2>Không tìm thấy sản phẩm</h2>
      )}
    </div>
  );
}
