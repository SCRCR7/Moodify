import { Link } from "react-router";
import FormGroup from "../component/FormGroup";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";

const Login = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  // handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin({ username, email, password });
    navigate("/home");
  };

  if (loading) {
    <main>
      <h1>Loading...</h1>
    </main>;
  }

  return (
    <main>
      <div className="formContainer">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <FormGroup
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            label={"username"}
            placeholder={"Enter username"}
          />
          <FormGroup
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            label={"email"}
            placeholder={"Enter email"}
          />
          <FormGroup
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            label={"password"}
            placeholder={"password"}
          />
          <button className="button">Login</button>
        </form>
        <p>
          Register Your Account ? <Link to={"/register"}>Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
