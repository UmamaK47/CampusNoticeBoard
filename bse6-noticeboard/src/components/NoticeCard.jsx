import { supabase } from "../supabaseClient"

const CATEGORY_STYLES = {
  Academic: { bg: "var(--purple-100)", color: "var(--purple-800)" },
  Event:    { bg: "var(--teal-100)",   color: "var(--teal-500)"   },
  Urgent:   { bg: "var(--red-100)",    color: "var(--red-500)"    },
  General:  { bg: "var(--amber-100)",  color: "var(--amber-500)"  },
}

function timeAgo(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000)
  if (diff < 60) return "just now"
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export default function NoticeCard({ notice, session }) {
  const isAuthor = session && session.user.id === notice.user_id
  const catStyle = CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.General

  const handleDelete = async () => {
    await supabase.from("notices").delete().eq("id", notice.id)
  }

  return (
    <div style={styles.card}>
      <div style={styles.topRow}>
        <span style={{ ...styles.badge, background: catStyle.bg, color: catStyle.color }}>
          {notice.category}
        </span>
        <span style={styles.time}>{timeAgo(notice.created_at)}</span>
      </div>

      <h3 style={styles.title}>{notice.title}</h3>
      <p style={styles.body}>{notice.body}</p>

      <div style={styles.footer}>
        <span style={styles.author}>
          <span style={styles.authorDot}></span>
          {notice.user_id.slice(0, 8)}...
        </span>
        {isAuthor && (
          <button onClick={handleDelete} style={styles.deleteBtn}>
            🗑 Delete
          </button>
        )}
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: "white",
    border: "1px solid var(--purple-100)",
    borderRadius: "var(--radius-lg)",
    padding: "20px 22px",
    marginBottom: "14px",
    boxShadow: "var(--shadow-sm)",
    transition: "box-shadow 0.18s, transform 0.18s",
  },
  topRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  badge: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    padding: "3px 10px",
    borderRadius: "50px",
    fontFamily: "var(--font-display)",
  },
  time: {
    fontSize: "12px",
    color: "var(--gray-400)",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontSize: "17px",
    fontWeight: 700,
    color: "var(--purple-800)",
    marginBottom: "8px",
    lineHeight: 1.3,
  },
  body: {
    fontSize: "14px",
    color: "var(--gray-600)",
    lineHeight: 1.7,
    marginBottom: "16px",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: "1px solid var(--purple-50)",
    paddingTop: "12px",
  },
  author: {
    fontSize: "12px",
    color: "var(--gray-400)",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  authorDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "var(--purple-400)",
    display: "inline-block",
  },
  deleteBtn: {
    fontSize: "12px",
    fontWeight: 600,
    color: "var(--red-500)",
    background: "var(--red-100)",
    border: "none",
    borderRadius: "50px",
    padding: "5px 14px",
    cursor: "pointer",
  },
}