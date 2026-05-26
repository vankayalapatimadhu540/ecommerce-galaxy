import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h2>📝 Register</h2>

      <input placeholder="Name" style={styles.input} />
      <input placeholder="Email" style={styles.input} />
      <input type="password" placeholder="Password" style={styles.input} />

      <button style={styles.button} onClick={() => navigate("/login")}>
        Register
      </button>

      <p style={styles.link} onClick={() => navigate("/login")}>
        Already have account?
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
    background: "#00b894",
    color: "white",
    cursor: "pointer",
  },
  link: {
    marginTop: "10px",
    color: "blue",
    cursor: "pointer",
  },
};