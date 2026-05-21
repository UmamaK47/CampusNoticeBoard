import { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"
import NoticeCard from "./NoticeCard"
import NoticeForm from "./NoticeForm"

const CATEGORIES = ["All", "Academic", "Event", "Urgent", "General"]

export default function NoticeBoard({ session }) {
  const [notices, setNotices] = useState([])
  const [filter, setFilter] = useState("All")
  const [loading, setLoading] = useState(true)

  const fetchNotices = async () => {
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .order("created_at", { ascending: false })
    if (!error) setNotices(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchNotices()
    const channel = supabase
      .channel("notices-channel")
      .on("postgres_changes", { event: "*", schema: "public", table: "notices" }, fetchNotices)
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [])

  const filtered = filter === "All" ? notices : notices.filter((n) => n.category === filter)

  return (
    <div>
      {session && <NoticeForm session={session} />}

      {/* Board header */}
      <div style={styles.boardHeader}>
        <div>
          <h2 style={styles.boardTitle}>Notice Feed</h2>
          <p style={styles.boardSub}>{notices.length} notices posted</p>
        </div>
        {/* Live indicator */}
        <div style={styles.liveChip}>
          <span style={styles.liveDot}></span>
          Live
        </div>
      </div>

      {/* Filter pills */}
      <div style={styles.filterRow}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              ...styles.filterPill,
              background: filter === cat ? "var(--purple-500)" : "white",
              color: filter === cat ? "white" : "var(--gray-600)",
              border: `1.5px solid ${filter === cat ? "var(--purple-500)" : "var(--purple-100)"}`,
              fontWeight: filter === cat ? 600 : 400,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notices */}
      {loading && (
        <div style={styles.emptyState}>
          <p style={styles.emptyText}>Loading notices...</p>
        </div>
      )}
      {!loading && filtered.length === 0 && (
        <div style={styles.emptyState}>
          <p style={styles.emptyIcon}>🗂️</p>
          <p style={styles.emptyText}>No notices found in this category.</p>
        </div>
      )}
      {filtered.map((notice) => (
        <NoticeCard key={notice.id} notice={notice} session={session} />
      ))}
    </div>
  )
}

const styles = {
  boardHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "16px",
  },
  boardTitle: {
    fontFamily: "var(--font-display)",
    fontSize: "20px",
    fontWeight: 700,
    color: "var(--purple-800)",
  },
  boardSub: {
    fontSize: "13px",
    color: "var(--gray-400)",
    marginTop: "2px",
  },
  liveChip: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    fontWeight: 600,
    color: "var(--teal-500)",
    background: "var(--teal-100)",
    padding: "5px 12px",
    borderRadius: "50px",
  },
  liveDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "var(--teal-500)",
    display: "inline-block",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  filterRow: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  filterPill: {
    padding: "7px 18px",
    borderRadius: "50px",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.15s",
    fontFamily: "var(--font-body)",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    background: "white",
    borderRadius: "var(--radius-lg)",
    border: "1px solid var(--purple-100)",
  },
  emptyIcon: { fontSize: "36px", marginBottom: "10px" },
  emptyText: { fontSize: "14px", color: "var(--gray-400)" },
}