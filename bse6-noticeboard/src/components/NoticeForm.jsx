import { useState } from "react"
import { supabase } from "../supabaseClient"

const CATEGORIES = ["Academic", "Event", "Urgent", "General"]

const CATEGORY_COLORS = {
  Academic: { bg: "var(--purple-100)", color: "var(--purple-800)" },
  Event:    { bg: "var(--teal-100)",   color: "var(--teal-500)"   },
  Urgent:   { bg: "var(--red-100)",    color: "var(--red-500)"    },
  General:  { bg: "var(--amber-100)",  color: "var(--amber-500)"  },
}

export default function NoticeForm({ session }) {
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [category, setCategory] = useState("General")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handlePost = async () => {
    setError("")
    if (!title.trim() || !body.trim()) {
      setError("Title and body are required.")
      return
    }
    setLoading(true)
    const { error } = await supabase.from("notices").insert({
      title, body, category, user_id: session.user.id,
    })
    if (error) setError(error.message)
    else { setTitle(""); setBody(""); setCategory("General") }
    setLoading(false)
  }

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.headerIcon}>✏️</span>
        <h2 style={styles.title}>Post a Notice</h2>
      </div>

      <input
        type="text"
        placeholder="Notice title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={styles.input}
      />
      <textarea
        placeholder="Write your notice here..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        style={{ ...styles.input, resize: "vertical", lineHeight: "1.5" }}
      />

      {/* Category selector as pill buttons */}
      <div style={styles.categoryRow}>
        <span style={styles.categoryLabel}>Category:</span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              ...styles.categoryPill,
              background: category === cat ? CATEGORY_COLORS[cat].bg : "white",
              color: category === cat ? CATEGORY_COLORS[cat].color : "var(--gray-400)",
              border: `1.5px solid ${category === cat ? CATEGORY_COLORS[cat].color : "var(--gray-100)"}`,
              fontWeight: category === cat ? 600 : 400,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <button onClick={handlePost} disabled={loading} style={styles.submitBtn}>
        {loading ? "Posting..." : "📌 Post Notice"}
      </button>

      {error && <p style={styles.error}>{error}</p>}
    </div>
  )
}

const styles = {
  card: {
    background: "white",
    border: "1px solid var(--purple-100)",
    borderRadius: "var(--radius-lg)",
    boxShadow: "var(--shadow-sm)",
    padding: "24px",
    marginBottom: "24px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "18px",
  },
  headerIcon: { fontSize: "20px" },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "17px",
    fontWeight: 700,
    color: "var(--purple-800)",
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
    color: "var(--gray-800)",
    fontFamily: "var(--font-body)",
  },
  categoryRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "16px",
  },
  categoryLabel: {
    fontSize: "13px",
    color: "var(--gray-400)",
    fontWeight: 500,
    marginRight: "4px",
  },
  categoryPill: {
    padding: "5px 14px",
    borderRadius: "50px",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.15s",
  },
  submitBtn: {
    padding: "12px 28px",
    background: "var(--purple-500)",
    color: "white",
    borderRadius: "var(--radius-md)",
    fontWeight: 600,
    fontSize: "14px",
    fontFamily: "var(--font-display)",
    letterSpacing: "0.01em",
  },
  error: {
    marginTop: "10px",
    fontSize: "13px",
    color: "var(--red-500)",
    fontWeight: 500,
  },
}