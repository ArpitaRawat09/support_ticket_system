import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = async () => {

        await logout();

        navigate("/login");

    };

    return (

        <nav className="navbar">

            <h2>Support Desk</h2>

            <div className="nav-right">

                <span>
                    Welcome, {user?.name}
                </span>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

        </nav>

    );

};

export default Navbar;