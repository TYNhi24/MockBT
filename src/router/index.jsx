import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import ProductDetails from "../pages/ProductDetails";
import Blog from "../pages/blog/Blog";
import PostDetail from "../pages/blog/PostDetail";
import User from "../pages/User";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/home/:id" element={<ProductDetails />} />
        <Route path="/blog" element={<Blog />} />

        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/contact" element={<User />} />
      </Route>
    </Routes>
  );
}

// import { Route, Routes } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";
// import Home from "../pages/Home";
// import About from "../pages/About";

// export default function Router() {
//   return (
//     <Routes>
//       <Route path="/" element={<MainLayout />}>
//         <Route index element={<Home />} />
//         <Route path="about" element={<About />} />
//       </Route>
//     </Routes>
//   );
// }
