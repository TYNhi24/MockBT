import React, { useEffect, useState } from "react";
import CommonTable from "../table/commonTable";

export default function User() {
  const [posts, setPosts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);
  //   useEffect(() => {
  //     fetch("https://jsonplaceholder.typicode.com/users")
  //       .then((res) => res.json())
  //       .then((data) => {
  //         const mapped = data.map((item) => ({
  //           ...item,
  //           address: JSON.stringify(item.address), // in ra nguyên object
  //           company: JSON.stringify(item.company), // in ra nguyên object
  //         }));
  //         setPosts(mapped);
  //       })
  //       .catch((err) => console.error(err));
  //   }, []);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((item) => ({
          ...item,
          address: `
            Street: ${item.address.street}, 
            Suite: ${item.address.suite}, 
            City: ${item.address.city}, 
            Zipcode: ${item.address.zipcode}, 
            Geo: (lat: ${item.address.geo.lat}, lng: ${item.address.geo.lng})
                    `.trim(),
          company: `
            Name: ${item.company.name}, 
            CatchPhrase: ${item.company.catchPhrase}, 
            BS: ${item.company.bs}
        `.trim(),
        }));
        setPosts(mapped);
      })
      .catch((err) => console.error(err));
  }, []);

  const columns = [
    { title: "ID", key: "id" },
    { title: "Name", key: "name" },
    { title: "UserName", key: "username" },
    { title: "Email", key: "email" },
    { title: "Address", key: "address" },
    { title: "Website", key: "website" },
    { title: "Company", key: "company" },
  ];

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 1);
  };

  return (
    <div>
      <h1>Danh sách users</h1>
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
          Load more
        </button>
      )}
    </div>
  );
}
