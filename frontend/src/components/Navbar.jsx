import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useContext(AuthContext);

  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
