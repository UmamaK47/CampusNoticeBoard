import { useEffect, useState } from "react"
import { supabase } from "./supabaseClient"
import Auth from "./components/Auth"
import NoticeBoard from "./components/NoticeBoard"

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
      <div style={styles.loadingDot}></div>
    </div>
  )

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logoGroup}>
            <div style={styles.logoIcon}>📌</div>
            <div>
              <h1 style={styles.logoTitle}>Campus Notice Board</h1>
              <p style={styles.logoSub}>Bahria University — BSE-6</p>
            </div>
          </div>

          {session ? (
            <div style={styles.userBadge}>
              <div style={styles.avatar}>
                {session.user.email[0].toUpperCase()}
              </div>
              <span style={styles.userEmail}>{session.user.email}</span>
              <button style={styles.signOutBtn} onClick={() => supabase.auth.signOut()}>
                Sign Out
              </button>
            </div>
          ) : (
            <div style={styles.guestBadge}>
              <span style={styles.guestDot}></span>
              Browsing as guest
            </div>
          )}
        </div>
      </header>

      {/* Main */}
      <main style={styles.main}>
        {!session && (
          <div style={styles.authWrapper}>
            <Auth />
          </div>
        )}
        <NoticeBoard session={session} />
      </main>
    </div>
  )
}

const styles = {
  wrapper: {
    minHeight: "100vh",
  },
  header: {
    background: "white",
    borderBottom: "1px solid rgba(196,168,255,0.3)",
    boxShadow: "0 2px 12px rgba(124,92,246,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  headerInner: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
  },
  logoGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoIcon: {
    fontSize: "28px",
    lineHeight: 1,
  },
  logoTitle: {
    fontFamily: "var(--font-display)",
    fontSize: "20px",
    fontWeight: 700,
    color: "var(--purple-800)",
    lineHeight: 1.2,
  },
  logoSub: {
    fontSize: "12px",
    color: "var(--gray-400)",
    marginTop: "2px",
  },
  userBadge: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "var(--purple-50)",
    border: "1px solid var(--purple-200)",
    borderRadius: "50px",
    padding: "6px 10px 6px 8px",
  },
  avatar: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    background: "var(--purple-400)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
    fontSize: "13px",
    fontFamily: "var(--font-display)",
  },
  userEmail: {
    fontSize: "13px",
    color: "var(--purple-800)",
    fontWeight: 500,
    maxWidth: "160px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  signOutBtn: {
    fontSize: "12px",
    fontWeight: 600,
    color: "var(--purple-600)",
    background: "white",
    border: "1px solid var(--purple-200)",
    borderRadius: "50px",
    padding: "4px 12px",
  },
  guestBadge: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "var(--gray-400)",
    background: "var(--gray-100)",
    padding: "6px 14px",
    borderRadius: "50px",
  },
  guestDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "var(--gray-400)",
    display: "inline-block",
  },
  main: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "32px 24px 60px",
  },
  authWrapper: {
    marginBottom: "28px",
  },
  loadingDot: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "3px solid var(--purple-200)",
    borderTopColor: "var(--purple-500)",
    animation: "spin 0.8s linear infinite",
  },
}