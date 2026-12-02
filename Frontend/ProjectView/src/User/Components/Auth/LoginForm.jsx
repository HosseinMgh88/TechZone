import { useContext, useState } from "react";
import AuthContext from "../../../Context/AuthContext";

function LoginForm({ setMode, closeModal }) {
  const { setUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [messageType, setMessageType] = useState("");
  const [pupUpMessage, setPupUpMessage] = useState("");

  const closeMessage = () => {
    const timer = setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
    return () => {
      clearTimeout(timer);
    };
  };

    const closeModalLate = () => {
    setTimeout(() => {
      closeModal()
    }, 3000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5182/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessageType(data.type);
        setPupUpMessage(data.message);
        closeMessage();
        return;
      }

      // دریافت اطلاعات کاربر لاگین‌شده از Backend با استفاده از Cookie
      const userResponse = await fetch("http://localhost:5182/api/auth/me", {
        credentials: "include",
      });

      const userData = await userResponse.json();
      setUser(userData);
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closeMessage();
      closeModalLate()
    } catch (err) {
      console.log(`error: ${err}`);
      setMessageType("error");
      setPupUpMessage("Unable to connect to the server.");
      closeMessage();
    }
  };

  return (
    <div className="login-form">
      <h2>Welcome Back</h2>
      <article>Login to your TechZone account</article>

      <div
        className={`pup-up-message ${
          pupUpMessage ? "active" : ""
        } ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Login</button>
      </form>

      <button
        className="swich-btn"
        type="button"
        onClick={() => setMode("register")}
      >
        Create Account
      </button>
    </div>
    
  );
}

export default LoginForm;
