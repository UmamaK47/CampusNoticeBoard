import { useState } from "react"
import { supabase } from "../supabaseClient"

export default function Auth() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSignUp, setIsSignUp] = useState(false)
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setMessage("")
    setLoading(true)
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setMessage(error.message)
      else setMessage("🎉 Account created! You are now signed in.")
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMessage(error.message)
    }
    setLoading(false)
  }

  return (
    <div style={styles.card}>
      <div style={styles.topStripe}></div>
      <div style={styles.body}>
        <h2 style={styles.title}>{isSignUp ? "Create an Account" : "Welcome Back"}</h2>
        <p style={styles.subtitle}>
          {isSignUp ? "Join to post notices on the board." : "Sign in to post and manage notices."}
        </p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />

        <button onClick={handleSubmit} disabled={loading} style={styles.primaryBtn}>
          {loading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
        </button>

        <button onClick={() => { setIsSignUp(!isSignUp); setMessage("") }} style={styles.ghostBtn}>
          {isSignUp ? "Already have an account? Sign In" : "No account yet? Sign Up"}
        </button>

        {message && (
          <p style={{ ...styles.message, color: message.startsWith("🎉") ? "var(--teal-500)" : "var(--red-500)" }}>
            {message}
          </p>
        )}
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: "white",
    borderRadius: "var(--radius-lg)",
    boxShadow: "var(--shadow-md)",
    overflow: "hidden",
    border: "1px solid var(--purple-100)",
  },
  topStripe: {
    height: "5px",
    background: "linear-gradient(90deg, var(--purple-400), var(--pink-500))",
  },
  body: {
    padding: "28px 28px 24px",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "20px",
    fontWeight: 700,
    color: "var(--purple-800)",
    marginBottom: "4px",
  },
  subtitle: {
    fontSize: "14px",
    color: "var(--gray-400)",
    marginBottom: "20px",
  },
  input: {
    display: "block",
    width: "100%",
    padding: "11px 14px",
    marginBottom: "12px",
    border: "1.5px solid var(--purple-100)",
    borderRadius: "var(--radius-md)",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.15s",
    color: "var(--gray-800)",
  },
  primaryBtn: {
    display: "block",
    width: "100%",
    padding: "12px",
    background: "var(--purple-500)",
    color: "white",
    borderRadius: "var(--radius-md)",
    fontWeight: 600,
    fontSize: "15px",
    marginBottom: "10px",
    fontFamily: "var(--font-display)",
    letterSpacing: "0.01em",
  },
  ghostBtn: {
    display: "block",
    width: "100%",
    padding: "10px",
    background: "var(--purple-50)",
    color: "var(--purple-600)",
    borderRadius: "var(--radius-md)",
    fontWeight: 500,
    fontSize: "13px",
    border: "1px solid var(--purple-100)",
  },
  message: {
    marginTop: "12px",
    fontSize: "13px",
    fontWeight: 500,
    textAlign: "center",
  },
}