// 1. /posts - hiện thị danh sách bài viết (API1) (theo list, card, table ... option)
// 2. /posts/detail/:id || /posts/:id - hiện thị chi tiết bài viết. và kèm theo comment (API2) của bài viết đó.
// 3. /users - hiện thị danh sách users theo table, viết component common table (API3)
// 4. Yêu cầu chung: chia router, sử dụng layout chung.

// ----
// API1: https://jsonplaceholder.typicode.com/posts
// API2: https://jsonplaceholder.typicode.com/comments?postId=2
// API3: https://jsonplaceholder.typicode.com/users

import React, { useEffect, useState } from "react";
import CommonTable from "../../table/commonTable";
import { Link } from "react-router-dom";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error(err));
  }, []);
  //b1
  //   const columns = [
  //     { title: "UserID", key: "userId" },
  //     { title: "ID", key: "id" },
  //     { title: "Title", key: "title" },
  //     { title: "Body", key: "body" },
  //   ];
  const columns = [
    { title: "UserID", key: "userId" },
    { title: "ID", key: "id" },
    {
      title: "Title",
      key: "title",
      render: (value, row) => <Link to={`/posts/${row.id}`}>{value}</Link>,
    },
    { title: "Body", key: "body" },
  ];
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 20);
  };

  return (
    <div>
      <h1>Danh sách bài viết</h1>
      <CommonTable columns={columns} data={posts.slice(0, visibleCount)} />

      {visibleCount < posts.length && (
        <button
          onClick={handleLoadMore}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Hiển thị thêm
        </button>
      )}
    </div>
  );
}
