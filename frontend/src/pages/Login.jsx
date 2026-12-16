import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../service/api";

const Login = () => {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            setLoading(true);

            const response = await api.post(
                "/auth/login",
                formData
            );

            login(response.data);

            navigate("/dashboard");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-container">

            <form className="login-card" onSubmit={handleSubmit}>

                <h1>Support Desk</h1>

                <p>Login to manage your support tickets</p>

                {error && <div className="error">{error}</div>}

                <label>Email</label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>

                    {loading ? "Logging in..." : "Login"}

                </button>

                <button
                    type="button"
                    className="secondary-button"
                    onClick={() => navigate("/register")}
                >
                    Create a new account
                </button>

            </form>

        </div>

    );

};

export default Login;