
import { useState } from "react";

function RegisterForm({ setMode, closeModal }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [registrationComplete, setRegistrationComplete] = useState(false);

  const closeMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessageType("error");
      setPupUpMessage("Passwords do not match.");
      closeMessage();
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5182/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessageType(data.type || "error");
        setPupUpMessage(
          data.message || "Registration failed. Please try again."
        );
        closeMessage();
        return;
      }

      setPupUpMessage("");
      setMessageType("");
      setRegistrationComplete(true);
    } catch (err) {
      setMessageType("error");
      setPupUpMessage("Unable to connect to the server.");
      closeMessage();
      console.error(err);
    }
  };

  if (registrationComplete) {
    return (
      <div className="check-email">
        <h2>Check Your Email</h2>
        <p>
          Your account has been created. Please check your inbox and click
          the confirmation link to activate your account.
        </p>
        <p>
          After confirming your email, you'll be automatically logged in
          to TechZone.
        </p>
        <p className="email-address">{email}</p>
        <button type="button" onClick={closeModal}>
          Close
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Register</h2>

      <div
        className={`pup-up-message ${
          pupUpMessage ? "active" : ""
        } ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>

      <form onSubmit={handleRegister}>
        <div>
          <label htmlFor="register-name">Name</label>
          <input
            type="text"
            required
            id="register-name"
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>

        <div>
          <label htmlFor="register-email">Email</label>
          <input
            type="email"
            required
            id="register-email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div>
          <label htmlFor="register-password">Password</label>
          <input
            type="password"
            required
            id="register-password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <div>
          <label htmlFor="register-confirm-password">
            Confirm Password
          </label>
          <input
            type="password"
            required
            id="register-confirm-password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            value={confirmPassword}
          />
        </div>

        <button type="submit">Create</button>
      </form>

      <button
        type="button"
        className="swich-btn"
        onClick={() => setMode("login")}
      >
        Already have an account? Login
      </button>
    </div>
  );
}

export default RegisterForm;
