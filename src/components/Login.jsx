import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Login() {
    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (!username || !password) {
            alert("Username dan password harus diisi!");
            return;
        }

        // Login sementara untuk testing
        const userData = {
            username: username,
            role: "admin",
        };

        const userToken = "token-sementara";

        login(userData, userToken);

        alert("Login berhasil!");
    };

    return (
        <div>
            <h1>SIMAS</h1>

            <h2>Selamat Datang</h2>

            <form onSubmit={handleLogin}>

                <div>
                    <label>Username</label>

                    <input
                        type="text"
                        placeholder="Masukkan username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div>
                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Masukkan password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit">
                    Masuk
                </button>

            </form>
        </div>
    );
}

export default Login;