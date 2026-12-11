
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth} from "../hooks/useAuth";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState ("");
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event){
    event.preventDefault();
    setError("");

    try{
      await register(name, email, password);
      navigate("/login"); // send them to login after registering
    }
    catch (error){
      setError(error.message);
    }
  
    console.log({
      name,
      email,
      password
    });

    navigate("/dashboard");
  }

  return (
    <div className="auth-page">
      

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >
        {error && <p className ="error-text">{error}</p>}
        <div className="auth-card"> 

        <h1>Create Account</h1>

        <label>Firstname</label>        
        <input type="text" placeholder="Firstname" value={name} 
        onChange={(event) =>
            setName(event.target.value)
          }
          required
        />

        <label>Email</label>
        <input type="email" placeholder="Email" value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          required
        />
        <label>Password</label>
        <input type="password" placeholder="Password" value={password}
          onChange={(event) =>
            setPassword(event.target.value)
          }
          required
        />

        <button type="submit"> Create Account </button>

        <p>
          Already have an account?
          <a href="/login"> Login</a>
        </p>
        </div>
      </form>
      
    </div>
  );
}

export default Register;

