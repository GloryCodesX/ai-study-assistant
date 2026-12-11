import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useAuth} from "../hooks/useAuth";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit (event){
    event.preventDefault();
    setError("");

    try{
      console.log("EMAIL:", email);
      console.log("EMAIL LENGTH:", email.length);

      console.log("PASSWORD:", password);
      console.log("PASSWORD LENGTH:", password.length);


      await login( email, password );
      console.log("LOGIN FINISHED");
      console.log("ABOUT TO NAVIGATE");

      navigate("/dashboard");
      console.log("NAVIGATE CALLED");
    } 
    catch(error){
    console.log("LOGIN ERROR:", error);
    console.log("BACKEND RESPONSE:", 
    JSON.stringify(error.response?.data, null, 2));

      setError(error.response?.data?.message|| "Login failed");
    }

  }

  return (
    <div className="auth-page">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >
        <div  className="auth-card"> 
        <h1>Welcome back</h1>
       {error && <p className="error-text">{error}</p>}  

        <label>Email</label>
        <input type="email"  placeholder="Enter your Email"  value={email}  onChange={(event) =>   setEmail(event.target.value) }
          required
        />
        

        <label>Password</label>

        <input type="password" placeholder=" Enter your Password" value={ password } onChange={(event) =>  setPassword(event.target.value)
          }
          required
        />
        
        <button type="submit"> Login </button>

        <p>
          Don't have an account?
          <a href="/register"> Register </a>
        </p>
        </div>


      </form>

    </div>
  );
}

export default Login;
