import "./Navigation.css";
import { Link } from "react-router-dom";

function Navigation({ menu }) {
  return (
    <ul>
      {menu.map((item, index) => (
        <li key={index}>
          <Link to={item.path}>{item.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default Navigation;
