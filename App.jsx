import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import {
  Heart,
  MessageCircle,
  Share2,
  Search,
  Home,
  User,
  PlusCircle,
  Send,
  LogOut,
  Sparkles
} from "lucide-react";

export default function App() {
  const [session, setSession] = useState(null);
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    checkSession();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchPosts();
    }
  }, [session]);

  async function checkSession() {
    const { data } = await supabase.auth.getSession();
    setSession(data.session);
    setLoading(false);
  }

  async function handleSignUp(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Account created! Check your email if confirmation is required.");
      setMode("login");
    }
  }

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      alert(error.message);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  async function fetchPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setPosts(data || []);
    }
  }

  async function createPost(e) {
    e.preventDefault();

    if (!postText.trim()) {
      alert("Write something first.");
      return;
    }

    const { error } = await supabase.from("posts").insert({
      user_id: session.user.id,
      content: postText
    });

    if (error) {
      alert(error.message);
      return;
    }

    setPostText("");
    fetchPosts();
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="logo-bubble">L</div>
        <p>Loading Lunara...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="brand">
            <div className="logo-bubble">L</div>
            <div>
              <h1>Lunara</h1>
              <p>Connect. Share. Shine.</p>
            </div>
          </div>

          <div className="auth-tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={mode === "signup" ? "active" : ""}
              onClick={() => setMode("signup")}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={mode === "login" ? handleLogin : handleSignUp}>
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="primary-btn" type="submit">
              {mode === "login" ? "Login to Lunara" : "Create Account"}
            </button>
          </form>

          <p className="hint">
            Inspired by social apps, but built as your own original platform.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand side-brand">
          <div className="logo-bubble">L</div>
          <div>
            <h2>Lunara</h2>
            <p>Social Space</p>
          </div>
        </div>

        <nav>
          <button className="nav-active">
            <Home size={20} />
            Home
          </button>
          <button>
            <Search size={20} />
            Search
          </button>
          <button>
            <PlusCircle size={20} />
            Create
          </button>
          <button>
            <MessageCircle size={20} />
            Messages
          </button>
          <button>
            <User size={20} />
            Profile
          </button>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="main-feed">
        <section className="topbar">
          <div>
            <h1>Welcome to Lunara</h1>
            <p>Share your thoughts, memories, and moments.</p>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search people or posts..." />
          </div>
        </section>

        <section className="stories">
          <div className="story create-story">
            <PlusCircle size={24} />
            <span>Create</span>
          </div>
          <div className="story">🌙<span>Night</span></div>
          <div className="story">✨<span>Vibes</span></div>
          <div className="story">📸<span>Moments</span></div>
          <div className="story">🎮<span>Games</span></div>
        </section>

        <section className="composer card">
          <div className="avatar">U</div>
          <form onSubmit={createPost}>
            <textarea
              placeholder="What's happening today?"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
            <div className="composer-actions">
              <span>
                <Sparkles size={16} />
                Text post muna. Photo/video soon.
              </span>
              <button type="submit">
                <Send size={16} />
                Post
              </button>
            </div>
          </form>
        </section>

        <section className="feed-list">
          {posts.length === 0 ? (
            <div className="empty-card card">
              <h3>No posts yet</h3>
              <p>Create your first Lunara post above.</p>
            </div>
          ) : (
            posts.map((post) => (
              <article className="post-card card" key={post.id}>
                <div className="post-header">
                  <div className="avatar">U</div>
                  <div>
                    <h3>Lunara User</h3>
                    <p>{new Date(post.created_at).toLocaleString()}</p>
                  </div>
                </div>

                <p className="post-content">{post.content}</p>

                <div className="post-preview">
                  <div className="preview-glow">
                    <span>🌙</span>
                    <p>Lunara moment</p>
                  </div>
                </div>

                <div className="post-actions">
                  <button>
                    <Heart size={18} />
                    Like
                  </button>
                  <button>
                    <MessageCircle size={18} />
                    Comment
                  </button>
                  <button>
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>

      <aside className="right-panel">
        <div className="card profile-mini">
          <div className="big-avatar">U</div>
          <h3>Your Profile</h3>
          <p>{session.user.email}</p>
          <button>Edit Profile</button>
        </div>

        <div className="card trend-card">
          <h3>Trending</h3>
          <p>#LunaraLaunch</p>
          <p>#GoodVibes</p>
          <p>#NewFriends</p>
        </div>

        <div className="card chat-card">
          <h3>Messages</h3>
          <p>Realtime chat coming next.</p>
        </div>
      </aside>
    </div>
  );
}