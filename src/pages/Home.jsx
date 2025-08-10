import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();

  const [sp] = useState([
    { id: 1, title: "san pham 1", des: "chi tiet sp 1" },
    { id: 2, title: "san pham 2", des: "chi tiet sp 2" },
    { id: 3, title: "san pham 3", des: "chi tiet sp 3" },
    { id: 4, title: "san pham 4", des: "chi tiet sp 4" },
  ]);

  const data = location.state || sp;

  return (
    <div>
      <article>
        <h1>Danh sach san pham</h1>
        {data.map((item) => (
          <article key={item.id}>
            <h2>
              {item.id}. {item.title}
            </h2>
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
