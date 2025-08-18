import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();

  const [sp] = useState([
    {
      id: 1,
      title: "Sản phẩm 1",
      des: "Chi tiết SP 1",
      image:
        "https://res.cloudinary.com/dqaab8odt/image/upload/v1755139973/b4_etermn.png",
    },
    {
      id: 2,
      title: "Sản phẩm 2",
      des: "Chi tiết SP 2",
      image:
        "https://res.cloudinary.com/dqaab8odt/image/upload/v1755139974/bo3_hzwhpw.png",
    },
    {
      id: 3,
      title: "Sản phẩm 3",
      des: "Chi tiết SP 3",
      image:
        "https://res.cloudinary.com/dqaab8odt/image/upload/v1755139973/bug2_ete9cy.png",
    },
    {
      id: 4,
      title: "Sản phẩm 4",
      des: "Chi tiết SP 4",
      image:
        "https://res.cloudinary.com/dqaab8odt/image/upload/v1755139973/bb1_u2ibjz.png",
    },
  ]);

  const data = location.state || sp;

  return (
    <div>
      <article>
        <h1>Danh sách sản phẩm</h1>
        {data.map((item) => (
          <article key={item.id} style={{ marginBottom: "20px" }}>
            <h2>
              {item.id}. {item.title}
            </h2>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <p>
              {item.des}{" "}
              <Link to={`/home/${item.id}?demo=${item.id}`}>Xem chi tiết</Link>
            </p>
          </article>
        ))}
      </article>
    </div>
  );
}
