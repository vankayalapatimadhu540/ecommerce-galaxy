import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h2>🔐 Login</h2>

      <input placeholder="Email" style={styles.input} />
      <input type="password" placeholder="Password" style={styles.input} />

      <button style={styles.button} onClick={() => navigate("/store")}>
        Login
      </button>

      <p style={styles.link} onClick={() => navigate("/register")}>
        Create Account
      </p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial",
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#6c5ce7",
    color: "white",
    cursor: "pointer",
  },
  link: {
    marginTop: "10px",
    color: "blue",
    cursor: "pointer",
  },
};