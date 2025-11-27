import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import axios from "axios";
import "./cadastro.css";

function Cadastro() {
   const navigate = useNavigate();
   const { theme, toggleTheme } = useTheme();
   const [nome, setNome] = useState('');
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
            'http://localhost:3000/user/cadastro',
            {
                email: email,
                nome: nome,
                senha: password,
            },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
       
        setMessage(`Usuário ${response.data.email || nome} cadastrado com sucesso!`);
        setNome('');
        setEmail('');
        setPassword('');
        
        // Redirecionar para login após 2 segundos
        setTimeout(() => {
            navigate('/login');
        }, 2000);
    } catch (err: any) {
        if (err.response && err.response.data) {
            const errorMessage = err.response.data.message;
            if (Array.isArray(errorMessage)) {
                setError(errorMessage.join(', '));
            } else {
                setError(errorMessage || 'Erro desconhecido.');
            }
        } else {
            setError('Não foi possível conectar ao servidor.');
        }
    }
};

return (
    <div className="cadastro-container">
        <button onClick={toggleTheme} className="theme-toggle-login">
            {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <div className="cadastro-card">
            <div className="cadastro-header-icon">📔</div>
            <h2 className="cadastro-title">Criar Conta</h2>
            <p className="cadastro-subtitle">Junte-se ao seu Diário Pessoal e comece a registrar seus pensamentos, memórias e experiências de forma privada e segura.</p>
            
            <form onSubmit={handleSubmit} className="cadastro-form">
                <div className="form-group">
                    <label htmlFor="nome" className="form-label">Nome</label>
                    <input
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                        className="form-input"
                        placeholder="Digite seu nome completo"
                    />
                </div>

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
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>

                <button type="submit" className="submit-button">
                    Cadastrar
                </button>
            </form>

            <div className="cadastro-footer">
                <p className="cadastro-footer-text">Já tem uma conta?</p>
                <Link to="/login" className="login-link">
                    Fazer Login
                </Link>
            </div>

            {message && <div className="message success">{message}</div>}
            {error && <div className="message error">{error}</div>}
        </div>
    </div>
);
}

export default Cadastro;
