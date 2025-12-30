import useAuthStore from "../lib/store/authStore.js";
import '../CSS/Dash.css'; 
import ManageEvents from "../components/ManageEvents.jsx";

const Dashboard = () => {
  const logout = useAuthStore((s) => s.logout);

  return (
    <div>
        <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">Event Horizon</div>

        <ul className="nav">
          <li className="active">Dashboard Overview</li>
          <li>My Events</li>
          <li>Create Event</li>
          <li>Saved Events</li>
          <li>Profile Settings</li>
        </ul>

        <div className="profile">
          <div className="avatar"></div>
          <div>
            <p className="name">Alex Johnson</p>
            <span className="view-profile">View profile</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Top Bar */}
        <header className="topbar">
          <h2>Dashboard</h2>
          <div className="user">
            <span className="notification"><i class="fa-solid fa-bell"></i></span>
            <span className="username">Alex Johnson</span>
            <div className="avatar small"></div>
          </div>
        </header>

        {/* Welcome */}
        <section className="welcome">
          <h3>Welcome back, Alex! </h3>
          <p>Here's what's happening with your events today.</p>
        </section>

        {/* Stats Cards */}
        <section className="stats">
          <div className="card">
            <p>Total Events Created</p>
            <h4>12</h4>
            <span className="link">View all events</span>
          </div>

          <div className="card">
            <p>Upcoming Events</p>
            <h4>2</h4>
            <span className="link">View schedule</span>
          </div>

          <div className="card">
            <p>Saved Events</p>
            <h4>5</h4>
            <span className="link">View saved</span>
          </div>
        </section>

        {/* Recent Events */}
        <ManageEvents /> 
        {/* Footer 
        <footer className="footer">
          <p>© 2024 EventFlow, Inc. All rights reserved.</p>
        </footer> */}
      </main>
    </div>
      
      <button className="logout" onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;



{/*
   <section className="events">
          <div className="events-header">
            <h3>Recent Events</h3>
            <button className="primary-btn">+ New Event</button>
          </div>

          <div className="event">
            <div className="event-info">
              <div className="thumb"></div>
              <div>
                <h4>Tech Startup Summit 2024</h4>
                <span>📅 Oct 24, 2024 · San Francisco, CA</span>
              </div>
            </div>
            
          </div>

          <div className="event">
            <div className="event-info">
              <div className="thumb"></div>
              <div>
                <h4>Digital Marketing Workshop</h4>
                <span>📅 Nov 12, 2024 · Online Webinar</span>
              </div>
            </div>
            
          </div>

          <div className="event">
            <div className="event-info">
              <div className="thumb"></div>
              <div>
                <h4>Design Systems Conference</h4>
                <span>📅 Sep 15, 2024 · Austin, TX</span>
              </div>
            </div>
            
          </div>

          <span className="link view-all">View all events →</span>
        </section>  */}