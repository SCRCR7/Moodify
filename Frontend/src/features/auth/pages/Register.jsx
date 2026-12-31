import { Link } from "react-router";
import "../style/form.scss";
import FormGroup from "../component/FormGroup";

import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useNavigate } from "react-router";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister({ username, email, password });
    navigate("/");
  };

  if (loading) {
    <main>
      <h1>Loading ....</h1>
    </main>;
  }

  return (
    <main>
      <div className="formContainer">
        <h1>Register</h1>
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
          <button className="button">Register</button>
        </form>
        <p>
          Login Your Account ? <Link to={"/login"}>Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
