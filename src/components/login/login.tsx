import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import axios from "axios";
import "./login.css";

function Login() {
   const navigate = useNavigate();
   const { theme, toggleTheme } = useTheme();
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [message, setMessage] = useState('');
   const [error, setError] = useState('');

   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
        const response = await axios.post(
            'http://localhost:3000/user/login',
            {
                email: email,
                senha: password,
            },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
       
        // Salvar token no localStorage
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Redirecionar para a página principal
        navigate('/home');
    } catch (err: any) {
        if (err.response && err.response.data) {
            const errorMessage = err.response.data.message;
            if (Array.isArray(errorMessage)) {
                setError(errorMessage.join(', '));
            } else {
                setError(errorMessage || 'Email ou senha inválidos.');
            }
        } else {
            setError('Não foi possível conectar ao servidor.');
        }
    }
};

return (
    <div className="login-container">
        <button onClick={toggleTheme} className="theme-toggle-login">
            {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <div className="login-card">
            <div className="login-header-icon">📔</div>
            <h2 className="login-title">Meu Diário Pessoal</h2>
            <p className="login-subtitle">Entre para acessar suas anotações pessoais</p>
            
            <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="form-input"
                        placeholder="Digite seu email"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password" className="form-label">Senha</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
                        required
                        className="form-input"
                        placeholder="Digite sua senha"
                    />
                </div>

                <button type="submit" className="submit-button">
                    Entrar
                </button>
            </form>

            <div className="login-footer">
                <p className="login-footer-text">Não tem uma conta?</p>
                <Link to="/cadastro" className="create-account-link">
                    Criar Conta
                </Link>
            </div>

            {message && <div className="message success">{message}</div>}
            {error && <div className="message error">{error}</div>}
        </div>
    </div>
);
}

export default Login;

