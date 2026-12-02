
import { useEffect, useContext, useState, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AuthContext from "../../Context/AuthContext";
import "../Components/Styles/ConfirmEmail.css"
function ConfirmEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { getUser } = useContext(AuthContext);

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState(
    "We're confirming your email address..."
  );

  const requestStarted = useRef(false);

  useEffect(() => {
    if (requestStarted.current) return;
    requestStarted.current = true;

    const confirmEmail = async () => {
      const userId = searchParams.get("userId");
      const token = searchParams.get("token");

      if (!userId || !token) {
        setStatus("error");
        setMessage("This confirmation link is invalid.");
        return;
      }

      try {
        const query = new URLSearchParams({ userId, token });

        const response = await fetch(
          `http://localhost:5182/api/auth/confirm-email?${query.toString()}`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setStatus("error");
          setMessage(
            data.message || "Email confirmation failed. Please try again."
          );
          return;
        }

        await getUser();

        setStatus("success");
        setMessage(
          data.message ||
            "Your email has been confirmed. You are now logged in!"
        );

        setTimeout(() => {
          navigate("/");
        }, 2000);
      } catch (error) {
        console.error("Email confirmation error:", error);
        setStatus("error");
        setMessage(
          "Something went wrong. Please check your connection and try again."
        );
      }
    };

    confirmEmail();
  }, [searchParams, navigate, getUser]);

  return (
    <main className="confirm-email-page">
      <section className={`confirm-email-card ${status}`}>
        <div className="confirm-email-icon" aria-hidden="true">
          {status === "loading" && "…"}
          {status === "success" && "✓"}
          {status === "error" && "!"}
        </div>

        <h1>
          {status === "loading" && "Confirming Your Email"}
          {status === "success" && "Email Confirmed!"}
          {status === "error" && "Confirmation Failed"}
        </h1>

        <p>{message}</p>

        {status === "loading" && (
          <div className="confirm-email-loader" aria-label="Loading" />
        )}

        {status === "success" && (
          <p className="confirm-email-note">
            Redirecting you to TechZone...
          </p>
        )}

        {status === "error" && (
          <button type="button" onClick={() => navigate("/login")}>
            Go to Login
          </button>
        )}
      </section>
    </main>
  );
}

export default ConfirmEmail;
