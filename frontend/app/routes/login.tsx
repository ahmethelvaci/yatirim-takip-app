// frontend/app/routes/login.tsx
import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await api.post("/login", { email, password });
            localStorage.setItem("token", response.data.token);
            navigate("/dashboard");
        } catch (error) {
            alert("Giriş başarısız!");
        }
    };

    return (
        <div style={{ padding: "2rem" }}>
            <h1>Giriş Yap</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="E-posta" value={email} onChange={e => setEmail(e.target.value)} /><br />
                <input type="password" placeholder="Şifre" value={password} onChange={e => setPassword(e.target.value)} /><br />
                <button type="submit">Giriş</button>
            </form>
        </div>
    );
}