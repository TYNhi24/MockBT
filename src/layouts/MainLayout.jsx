import { Outlet } from "react-router-dom";
import Header from "../component/Header";
import Navigation from "../component/NavigationBar";

export default function MainLayout() {
  const menuData = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <div>
      <Header />
      <Navigation menu={menuData} /> {/* truyền menuData qua props */}
      <main style={{ padding: "30px" }}>
        <Outlet />
      </main>
    </div>
  );
}
