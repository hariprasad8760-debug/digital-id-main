import { useMemo, useState } from 'react';

const statCards = [
  { label: 'Total Attendance', value: '85%', tone: 'indigo', meta: 'Good', icon: 'people' },
  { label: 'Classes Attended', value: '68', tone: 'green', meta: 'This Month', icon: 'calendar' },
  { label: 'Subjects', value: '6', tone: 'orange', meta: 'Enrolled', icon: 'book' },
  { label: 'Pending Fees', value: '₹2,500', tone: 'violet', meta: 'Due Amount', icon: 'wallet' },
];

const attendanceSeries = [72, 78, 82, 85, 85];
const attendanceLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'This Week'];

const subjects = [
  { name: 'Data Structures', percent: 90, tone: '#3b82f6' },
  { name: 'DBMS', percent: 82, tone: '#22c55e' },
  { name: 'Operating Systems', percent: 75, tone: '#f97316' },
  { name: 'Web Development', percent: 88, tone: '#8b5cf6' },
  { name: 'Maths', percent: 80, tone: '#fb7185' },
];

const schedule = [
  { time: '09:00 AM', end: '10:00 AM', title: 'Data Structures', subtitle: 'CSE - III Year', status: 'Completed' },
  { time: '10:15 AM', end: '11:15 AM', title: 'Database Management', subtitle: 'CSE - III Year', status: 'Ongoing' },
  { time: '11:30 AM', end: '12:30 PM', title: 'Operating Systems', subtitle: 'CSE - III Year', status: 'Upcoming' },
];

const notices = [
  { title: 'Internal Exam Time Table', date: '28 May 2024', tone: 'rose' },
  { title: 'College Cultural Fest', date: '27 May 2024', tone: 'green' },
  { title: 'Holiday on 31 May', date: '26 May 2024', tone: 'blue' },
];

const loginCampusImage = svgDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a1455" />
        <stop offset="55%" stop-color="#1f2d7b" />
        <stop offset="100%" stop-color="#0a0f2c" />
      </linearGradient>
      <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8fa4ff" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#8fa4ff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="building" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4c588f" />
        <stop offset="100%" stop-color="#121a38" />
      </linearGradient>
      <linearGradient id="window" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe7a6" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#ffbf5d" stop-opacity="0.65" />
      </linearGradient>
      <radialGradient id="tree" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#2e8b57" />
        <stop offset="100%" stop-color="#103319" />
      </radialGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#sky)" />
    <ellipse cx="600" cy="520" rx="280" ry="110" fill="url(#glow)" />
    <rect y="560" width="1200" height="240" fill="#081125" />
    <rect x="180" y="455" width="530" height="205" rx="6" fill="url(#building)" />
    <rect x="255" y="395" width="290" height="265" rx="6" fill="#24325f" />
    <rect x="610" y="430" width="360" height="230" rx="6" fill="#2a315b" />
    <rect x="255" y="455" width="290" height="30" fill="#25345f" />
    <rect x="610" y="430" width="360" height="30" fill="#2f3765" />
    <g opacity="0.92">
      <rect x="292" y="430" width="26" height="110" fill="url(#window)" />
      <rect x="330" y="430" width="26" height="110" fill="url(#window)" />
      <rect x="368" y="430" width="26" height="110" fill="url(#window)" />
      <rect x="406" y="430" width="26" height="110" fill="url(#window)" />
      <rect x="444" y="430" width="26" height="110" fill="url(#window)" />
      <rect x="654" y="470" width="24" height="88" fill="url(#window)" />
      <rect x="690" y="470" width="24" height="88" fill="url(#window)" />
      <rect x="726" y="470" width="24" height="88" fill="url(#window)" />
      <rect x="762" y="470" width="24" height="88" fill="url(#window)" />
      <rect x="798" y="470" width="24" height="88" fill="url(#window)" />
      <rect x="834" y="470" width="24" height="88" fill="url(#window)" />
      <rect x="870" y="470" width="24" height="88" fill="url(#window)" />
    </g>
    <rect x="0" y="670" width="1200" height="130" fill="#0a1730" />
    <path d="M 0 690 C 160 640 260 650 360 680 S 560 715 720 680 S 960 640 1200 690 L 1200 800 L 0 800 Z" fill="#132748" />
    <g fill="url(#tree)">
      <circle cx="70" cy="590" r="46" />
      <circle cx="118" cy="572" r="54" />
      <circle cx="1040" cy="580" r="56" />
      <circle cx="1090" cy="556" r="62" />
      <circle cx="1145" cy="588" r="44" />
    </g>
    <g opacity="0.9">
      <rect x="78" y="620" width="8" height="70" fill="#3f2d1a" />
      <rect x="108" y="608" width="8" height="82" fill="#3f2d1a" />
      <rect x="1060" y="628" width="8" height="70" fill="#3f2d1a" />
      <rect x="1110" y="610" width="8" height="88" fill="#3f2d1a" />
      <rect x="1142" y="636" width="8" height="62" fill="#3f2d1a" />
    </g>
  </svg>
`);

const dashboardCampusImage = svgDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#78b7ff" />
        <stop offset="60%" stop-color="#cfe7ff" />
        <stop offset="100%" stop-color="#f6fbff" />
      </linearGradient>
      <linearGradient id="build2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b4c6d9" />
        <stop offset="100%" stop-color="#647a99" />
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e7f3ff" stop-opacity="0.94" />
        <stop offset="100%" stop-color="#85baf4" stop-opacity="0.65" />
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#sky2)" />
    <rect y="560" width="1200" height="240" fill="#e8eef6" />
    <path d="M 0 560 C 180 525 250 545 390 580 S 650 625 820 585 S 1010 535 1200 560 L 1200 800 L 0 800 Z" fill="#d8e2ee" />
    <rect x="180" y="245" width="170" height="250" rx="6" fill="#d6dee8" />
    <rect x="350" y="195" width="210" height="300" rx="6" fill="url(#build2)" />
    <rect x="560" y="230" width="250" height="265" rx="6" fill="#cad6e5" />
    <rect x="810" y="215" width="240" height="280" rx="6" fill="#d8e3ef" />
    <rect x="390" y="225" width="130" height="270" rx="4" fill="url(#glass)" />
    <rect x="605" y="255" width="140" height="225" rx="4" fill="url(#glass)" />
    <rect x="860" y="245" width="120" height="245" rx="4" fill="url(#glass)" />
    <rect x="190" y="465" width="880" height="26" rx="13" fill="#9ab5d0" />
    <g fill="#f7fbff" opacity="0.92">
      <rect x="412" y="245" width="18" height="24" />
      <rect x="442" y="245" width="18" height="24" />
      <rect x="472" y="245" width="18" height="24" />
      <rect x="502" y="245" width="18" height="24" />
      <rect x="634" y="275" width="18" height="24" />
      <rect x="664" y="275" width="18" height="24" />
      <rect x="694" y="275" width="18" height="24" />
      <rect x="724" y="275" width="18" height="24" />
      <rect x="888" y="265" width="18" height="24" />
      <rect x="918" y="265" width="18" height="24" />
      <rect x="948" y="265" width="18" height="24" />
      <rect x="978" y="265" width="18" height="24" />
    </g>
    <g fill="#78a961">
      <circle cx="160" cy="520" r="52" />
      <circle cx="116" cy="540" r="38" />
      <circle cx="1048" cy="520" r="52" />
      <circle cx="1100" cy="544" r="36" />
    </g>
    <rect x="158" y="548" width="10" height="98" fill="#6c5031" />
    <rect x="1048" y="548" width="10" height="98" fill="#6c5031" />
    <circle cx="615" cy="560" r="14" fill="#f0f5fb" />
    <circle cx="648" cy="566" r="14" fill="#f0f5fb" />
    <circle cx="680" cy="558" r="14" fill="#f0f5fb" />
    <circle cx="712" cy="564" r="14" fill="#f0f5fb" />
  </svg>
`);

function svgDataUri(markup) {
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}")`;
}

function App() {
  const [view, setView] = useState('login');

  const chartPoints = useMemo(() => {
    const width = 520;
    const height = 220;
    const paddingX = 28;
    const paddingY = 18;
    const max = 100;
    const series = [35, ...attendanceSeries];

    return series.map((value, index) => {
      const x = paddingX + (index * (width - paddingX * 2)) / (series.length - 1);
      const y = height - paddingY - (value / max) * (height - paddingY * 2);
      return { x, y, value };
    });
  }, []);

  const attendanceLine = useMemo(
    () => chartPoints.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' '),
    [chartPoints],
  );

  const attendanceArea = useMemo(
    () => `${attendanceLine} L ${chartPoints.at(-1).x} 202 L ${chartPoints[0].x} 202 Z`,
    [attendanceLine, chartPoints],
  );

  if (view === 'login') {
    return <LoginScreen onLogin={() => setView('dashboard')} />;
  }

  return (
    <DashboardScreen
      onLogout={() => setView('login')}
      chartPoints={chartPoints}
      attendanceLine={attendanceLine}
      attendanceArea={attendanceArea}
    />
  );
}

function LoginScreen({ onLogin }) {
  return (
    <div className="login-shell">
      <section className="login-brand" style={{ '--campus-image': loginCampusImage }}>
        <div className="login-brand__backdrop" />
        <div className="login-brand__glow login-brand__glow--one" />
        <div className="login-brand__glow login-brand__glow--two" />
        <div className="login-brand__content">
          <div className="shield-badge" aria-hidden="true">
            <Icon name="shieldGrad" />
          </div>
          <h1>SMART CAMPUS</h1>
          <h2>ATTENDANCE SYSTEM</h2>
          <div className="brand-rule" />
          <p>RFID Based Intelligent Attendance Management for a Smarter Campus</p>
        </div>
        <div className="campus-silhouette" aria-hidden="true">
          <div className="campus-silhouette__path" />
          <div className="campus-silhouette__building campus-silhouette__building--one" />
          <div className="campus-silhouette__building campus-silhouette__building--two" />
          <div className="campus-silhouette__building campus-silhouette__building--three" />
          <div className="campus-silhouette__trees" />
        </div>
        <div className="feature-strip">
          <Feature icon="signal" title="RFID Technology" subtitle="Fast & Secure" />
          <Feature icon="shield" title="Secure System" subtitle="100% Protected" />
          <Feature icon="stats" title="Real-time Tracking" subtitle="Live Attendance" />
        </div>
        <div className="copyright">© 2024 Smart Campus. All rights reserved.</div>
      </section>

      <section className="auth-panel">
        <button className="help-pill" type="button">
          <span className="help-pill__icon">?</span>
          Need Help?
        </button>

        <div className="auth-card">
          <h3>Welcome Back!</h3>
          <p>Login to your account to continue</p>

          <div className="field-group">
            <Field icon="user" placeholder="Username / Email" />
            <Field icon="lock" placeholder="Password" trailing="eye" />
            <Field icon="roles" placeholder="Select Role" trailing="chevron" />
          </div>

          <div className="auth-row">
            <label className="checkline">
              <span className="checkline__box" />
              Remember me
            </label>
            <a href="/" onClick={(event) => event.preventDefault()}>
              Forgot Password?
            </a>
          </div>

          <button className="login-button" type="button" onClick={onLogin}>
            <span>Login</span>
            <span aria-hidden="true">→</span>
          </button>

          <div className="divider">
            <span />
            <strong>OR LOGIN AS</strong>
            <span />
          </div>

          <div className="role-grid">
            <RoleCard tone="indigo" icon="admin" label="Admin" />
            <RoleCard tone="green" icon="staff" label="Staff" />
            <RoleCard tone="orange" icon="student" label="Student" />
          </div>

          <div className="register-line">
            Don't have an account? <a href="/" onClick={(event) => event.preventDefault()}>Register Now</a>
          </div>
        </div>
      </section>
    </div>
  );
}

function DashboardScreen({ onLogout, chartPoints, attendanceLine, attendanceArea }) {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <div className="sidebar__logo"><Icon name="shieldGrad" /></div>
          <div>
            <h2>Smart Campus</h2>
            <p>Student Portal</p>
          </div>
        </div>

        <nav className="sidebar__nav">
          <NavItem icon="home" active label="Dashboard" />
          <NavItem icon="calendar" label="Attendance" />
          <NavItem icon="wallet" label="Fees" />
          <NavItem icon="profile" label="Profile" />
        </nav>

        <button className="logout-button" type="button" onClick={onLogout}>
          <Icon name="logout" />
          Logout
        </button>

        <div className="sidebar__art" aria-hidden="true">
          <div className="sidebar__art-glow" />
          <div className="sidebar__art-buildings" />
          <div className="sidebar__art-student" />
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-top">
          <div className="mobile-menu" aria-hidden="true">☰</div>
          <div className="welcome-block">
            <p>Welcome back,</p>
            <h1>Durai B <span aria-hidden="true">👋</span></h1>
            <span>Have a great day and keep learning!</span>
          </div>
          <div className="hero-card" style={{ '--hero-image': dashboardCampusImage }}>
            <div className="hero-card__overlay" />
            <div className="hero-card__campus" aria-hidden="true" />
          </div>
          <div className="top-actions">
            <button className="icon-pill" type="button">
              <span className="icon-pill__badge">3</span>
              <Icon name="bell" />
            </button>
            <button className="profile-pill" type="button">
              <img alt="Durai B" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80" />
              <div>
                <strong>Durai B</strong>
                <span>Student</span>
              </div>
              <span className="profile-pill__chev">⌄</span>
            </button>
            <div className="date-card">
              <Icon name="date" />
              <div>
                <strong>28 May 2024</strong>
                <span>Tuesday, 10:45 AM</span>
              </div>
            </div>
          </div>
        </header>

        <section className="stats-grid">
          {statCards.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>

        <section className="content-grid">
          <article className="card attendance-card">
            <div className="card-head">
              <h3>Attendance Overview</h3>
              <button type="button" className="chip">This Month <span>⌄</span></button>
            </div>
            <div className="chart-wrap">
              <svg viewBox="0 0 520 220" preserveAspectRatio="none" className="chart-svg" aria-label="Attendance overview chart">
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#7c8cff" stopOpacity="0.36" />
                    <stop offset="100%" stopColor="#7c8cff" stopOpacity="0.04" />
                  </linearGradient>
                </defs>
                <path d={attendanceArea} fill="url(#chartFill)" />
                <path d={attendanceLine} fill="none" stroke="#3d5cff" strokeWidth="4" strokeLinecap="round" />
                {chartPoints.map((point, index) => {
                  const isAnchor = index === 0;
                  const label = attendanceSeries[index - 1];

                  return (
                    <g key={`${point.x}-${point.y}`}>
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={isAnchor ? '5' : '7'}
                        fill="#3d5cff"
                        opacity={isAnchor ? '0.22' : '1'}
                        stroke="#dce5ff"
                        strokeWidth={isAnchor ? '2' : '4'}
                      />
                      {!isAnchor ? (
                        <text x={point.x} y={point.y - 16} textAnchor="middle" className="chart-label">
                          {label}%
                        </text>
                      ) : null}
                    </g>
                  );
                })}
                <line x1="28" y1="202" x2="492" y2="202" stroke="#e5eaff" strokeWidth="1.5" />
              </svg>
              <div className="chart-axis">
                {attendanceLabels.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </article>

          <article className="card schedule-card">
            <div className="card-head card-head--compact">
              <h3>Today's Schedule</h3>
            </div>
            <div className="schedule-list">
              {schedule.map((item) => (
                <div className="schedule-row" key={item.title}>
                  <div className="schedule-time">
                    <strong>{item.time}</strong>
                    <span>{item.end}</span>
                  </div>
                  <div className="schedule-body">
                    <h4>{item.title}</h4>
                    <p>{item.subtitle}</p>
                  </div>
                  <span className={`status status--${item.status.toLowerCase()}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="card profile-card">
            <div className="card-head card-head--compact">
              <h3>Quick Profile</h3>
            </div>
            <div className="quick-profile">
              <div className="quick-profile__avatar">DB</div>
              <div className="quick-profile__details">
                <h4>Durai B</h4>
                <p>III Year CSE</p>
                <span>Roll No: 21CS056</span>
              </div>
              <button type="button" className="outline-button">View Profile</button>
            </div>
          </article>

          <article className="card subject-card">
            <div className="card-head">
              <h3>Attendance by Subject</h3>
            </div>
            <div className="donut-wrap">
              <div className="donut" aria-hidden="true">
                <span>85%</span>
                <small>Overall</small>
              </div>
              <div className="subject-legend">
                {subjects.map((item) => (
                  <div className="subject-legend__row" key={item.name}>
                    <span className="subject-legend__swatch" style={{ background: item.tone }} />
                    <strong>{item.name}</strong>
                    <span>{item.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="card fee-card">
            <div className="card-head">
              <h3>Fee Details</h3>
              <a href="/" onClick={(event) => event.preventDefault()}>View Details</a>
            </div>
            <div className="fee-summary">
              <div>
                <span>Total Fees</span>
                <strong>₹35,000</strong>
              </div>
              <div>
                <span>Paid</span>
                <strong className="success">₹32,500</strong>
              </div>
              <div>
                <span>Pending</span>
                <strong className="danger">₹2,500</strong>
              </div>
            </div>
            <div className="progress-bar">
              <div className="progress-bar__fill" />
            </div>
            <div className="progress-text">92.86% Paid</div>
          </article>

          <article className="card notices-card">
            <div className="card-head">
              <h3>Recent Notices</h3>
              <a href="/" onClick={(event) => event.preventDefault()}>View All</a>
            </div>
            <div className="notice-list">
              {notices.map((item) => (
                <div className="notice-row" key={item.title}>
                  <div className={`notice-dot notice-dot--${item.tone}`} />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.date}</span>
                  </div>
                  <div className={`notice-icon notice-icon--${item.tone}`} />
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function Feature({ icon, title, subtitle }) {
  return (
    <div className="feature-strip__item">
      <div className={`feature-strip__icon feature-strip__icon--${icon}`}><Icon name={icon} /></div>
      <strong>{title}</strong>
      <span>{subtitle}</span>
    </div>
  );
}

function Field({ icon, placeholder, trailing }) {
  return (
    <label className="field">
      <span className="field__icon"><Icon name={icon} /></span>
      <input placeholder={placeholder} aria-label={placeholder} />
      {trailing ? <span className="field__trailing"><Icon name={trailing} /></span> : null}
    </label>
  );
}

function RoleCard({ tone, icon, label }) {
  return (
    <button className={`role-card role-card--${tone}`} type="button">
      <span className="role-card__icon"><Icon name={icon} /></span>
      <span>{label}</span>
    </button>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <button className={`nav-item${active ? ' nav-item--active' : ''}`} type="button">
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );
}

function StatCard({ label, value, tone, meta, icon }) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <div className="stat-card__icon"><Icon name={icon} /></div>
      <div>
        <strong>{label}</strong>
        <h4>{value}</h4>
        <span>{meta}</span>
      </div>
    </article>
  );
}

function Icon({ name }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    viewBox: '0 0 24 24',
  };

  switch (name) {
    case 'shieldGrad':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="shieldGradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#b8a9ff" />
              <stop offset="50%" stopColor="#4f7cff" />
              <stop offset="100%" stopColor="#6e2cff" />
            </linearGradient>
          </defs>
          <path d="M32 4 52 12v14c0 14-8 25-20 34C20 51 12 40 12 26V12l20-8Z" fill="url(#shieldGradient)" opacity="0.18" />
          <path d="M32 8 48 14v12c0 11-6 21-16 28-10-7-16-17-16-28V14l16-6Z" fill="none" stroke="url(#shieldGradient)" strokeWidth="3" />
          <path d="M24 29.5 31 23l10 6.5-10 6.5-7-6.5Z" fill="#fff" opacity="0.95" />
          <path d="M32 36v6" stroke="#fff" strokeWidth="2.5" />
          <circle cx="32" cy="45" r="2" fill="#fff" />
        </svg>
      );
    case 'signal':
      return <svg {...common}><path d="M4 14c4-4 8-6 12-6s8 2 12 6" /><path d="M7 17c3-3 6-4 9-4s6 1 9 4" /><path d="M10 20c2-2 4-3 6-3s4 1 6 3" /><circle cx="16" cy="24" r="1.5" fill="currentColor" stroke="none" /></svg>;
    case 'shield':
      return <svg {...common}><path d="M12 4 20 7v6c0 5-3 9-8 13-5-4-8-8-8-13V7l8-3Z" /><path d="m9 13 2 2 4-4" /></svg>;
    case 'stats':
      return <svg {...common}><path d="M5 19V9" /><path d="M12 19V5" /><path d="M19 19v-7" /><path d="M3 19h18" /></svg>;
    case 'people':
      return <svg {...common}><circle cx="8.5" cy="8.5" r="2.7" /><circle cx="16" cy="10" r="2.2" /><path d="M4.5 19c.8-2.8 2.8-4.4 4.5-4.4S13 16.2 13.8 19" /><path d="M13.5 19c.5-1.8 1.8-3 3-3s2.5 1.2 3 3" /></svg>;
    case 'book':
      return <svg {...common}><path d="M5 4.5h9.5A2.5 2.5 0 0 1 17 7v12a2 2 0 0 0-2-2H5z" /><path d="M5 4.5A2.5 2.5 0 0 0 2.5 7v10.5A2.5 2.5 0 0 1 5 15h10" /><path d="M7.5 8h5" /></svg>;
    case 'user':
    case 'profile':
      return <svg {...common}><circle cx="12" cy="8" r="3.2" /><path d="M5.5 19c1.5-4 4-6 6.5-6s5 2 6.5 6" /></svg>;
    case 'lock':
      return <svg {...common}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case 'eye':
      return <svg {...common}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.8" /></svg>;
    case 'chevron':
      return <svg {...common}><path d="m7 10 5 5 5-5" /></svg>;
    case 'roles':
      return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M4.5 19c1-3 3.1-5 4.5-5s3.5 2 4.5 5" /><path d="M15 9a3 3 0 1 1 0 6" /><path d="M14 19c.7-2.2 2-3.5 3-3.5s2.3 1.3 3 3.5" /></svg>;
    case 'admin':
      return <svg {...common}><path d="M12 3 4 6v5c0 4.8 3 8.6 8 11 5-2.4 8-6.2 8-11V6l-8-3Z" /><path d="M9 12h6" /><path d="M12 9v6" /></svg>;
    case 'staff':
      return <svg {...common}><path d="M8 9a4 4 0 1 1 8 0c0 2-1 3-2 4 2 1 4 3 4 6H6c0-3 2-5 4-6-1-1-2-2-2-4Z" /></svg>;
    case 'student':
      return <svg {...common}><path d="M4 10 12 5l8 5-8 5-8-5Z" /><path d="M7 12v4c0 1.8 2.2 3 5 3s5-1.2 5-3v-4" /></svg>;
    case 'home':
      return <svg {...common}><path d="m4 11 8-6 8 6" /><path d="M6 10v8h12v-8" /><path d="M10 18v-5h4v5" /></svg>;
    case 'calendar':
      return <svg {...common}><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M8 4v4M16 4v4M4 11h16" /></svg>;
    case 'wallet':
      return <svg {...common}><path d="M4 8h16v10H5.5A1.5 1.5 0 0 1 4 16.5V8Z" /><path d="M6 8V6.5A1.5 1.5 0 0 1 7.5 5h10" /><circle cx="16" cy="13" r="1.2" /></svg>;
    case 'logout':
      return <svg {...common}><path d="M10 17H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4" /><path d="M14 7l5 5-5 5" /><path d="M19 12H9" /></svg>;
    case 'bell':
      return <svg {...common}><path d="M12 5a4 4 0 0 0-4 4v2.1c0 .9-.3 2.4-1 3.5l-1 1.4h12l-1-1.4c-.7-1.1-1-2.6-1-3.5V9a4 4 0 0 0-4-4Z" /><path d="M9.5 18a2.5 2.5 0 0 0 5 0" /></svg>;
    case 'date':
      return <svg {...common}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="8" /></svg>;
  }
}

export default App;