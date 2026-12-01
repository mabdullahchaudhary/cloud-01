const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;

// API endpoint taake browser se live load balancing test ho sake
app.get('/api/status', (req, res) => {
  res.json({
    hostname: os.hostname(),
    platform: `${os.type()} ${os.release()}`,
    uptimeMins: Math.floor(os.uptime() / 60),
    freeMemMB: Math.round(os.freemem() / 1024 / 1024),
    totalMemMB: Math.round(os.totalmem() / 1024 / 1024),
    timestamp: new Date().toLocaleTimeString()
  });
});

app.get('/', (req, res) => {
  const hostname = os.hostname();
  const uptime = Math.floor(os.uptime() / 60);

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>CloudScale Azure | High-Availability Node.js Cluster</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
      <style>
        :root {
          --bg: #f8fafc;
          --surface: #ffffff;
          --text-main: #0f172a;
          --text-muted: #475569;
          --primary: #2563eb;
          --primary-hover: #1d4ed8;
          --accent: #0ea5e9;
          --success: #10b981;
          --border: #e2e8f0;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Inter', sans-serif;
          background-color: var(--bg);
          background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
          background-size: 28px 28px;
          color: var(--text-main);
          line-height: 1.6;
        }
        /* Navbar */
        nav {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          padding: 1rem 6%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: -0.02em;
          color: var(--text-main);
        }
        .brand-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: 8px;
          display: grid;
          place-items: center;
          color: white;
          font-weight: 800;
        }
        .nav-right { display: flex; align-items: center; gap: 1rem; }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: #ecfdf5;
          color: #065f46;
          border: 1px solid #a7f3d0;
          padding: 0.35rem 0.9rem;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 600;
        }
        .dot {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.9; }
          70% { transform: scale(1.2); opacity: 0.4; }
          100% { transform: scale(0.95); opacity: 0.9; }
        }

        /* Hero Section */
        .container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }
        .hero {
          text-align: center;
          padding: 4.5rem 0 3rem;
        }
        .tag {
          display: inline-block;
          background: #eff6ff;
          color: var(--primary);
          border: 1px solid #bfdbfe;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 0.35rem 0.9rem;
          border-radius: 999px;
          margin-bottom: 1.25rem;
        }
        .hero h1 {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 1.2rem;
        }
        .gradient-text {
          background: linear-gradient(135deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero p {
          font-size: 1.12rem;
          color: var(--text-muted);
          max-width: 640px;
          margin: 0 auto 2.2rem;
        }
        .btn-group {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .btn {
          padding: 0.85rem 1.6rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }
        .btn-primary {
          background: var(--primary);
          color: white;
          box-shadow: 0 10px 20px -5px rgba(37, 99, 235, 0.35);
        }
        .btn-primary:hover { background: var(--primary-hover); transform: translateY(-2px); }
        .btn-secondary {
          background: var(--surface);
          color: var(--text-main);
          border: 1px solid var(--border);
        }
        .btn-secondary:hover { background: #f1f5f9; }

        /* Live Telemetry Dashboard Card */
        .dashboard {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 2rem;
          box-shadow: 0 20px 35px -10px rgba(15, 23, 42, 0.06);
          margin-bottom: 4rem;
        }
        .dash-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .dash-title { font-weight: 700; font-size: 1.05rem; }
        .dash-sub { font-size: 0.85rem; color: var(--text-muted); }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 1.25rem;
        }
        .stat-box {
          background: #f8fafc;
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.25rem;
        }
        .stat-label {
          font-size: 0.78rem;
          text-transform: uppercase;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.04em;
          margin-bottom: 0.4rem;
        }
        .stat-val {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .stat-val.highlight { color: var(--primary); }

        /* Request Log */
        .log-box {
          margin-top: 1.5rem;
          background: #f1f5f9;
          border-radius: 10px;
          padding: 1rem 1.25rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.82rem;
          color: #334155;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        /* Architecture Cards */
        .section-title {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .section-title h2 { font-size: 1.85rem; font-weight: 800; letter-spacing: -0.02em; }
        .section-title p { color: var(--text-muted); }

        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4.5rem;
        }
        .feature-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 1.85rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.08);
        }
        .icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: #eff6ff;
          color: var(--primary);
          display: grid;
          place-items: center;
          font-weight: 800;
          font-size: 1.2rem;
          margin-bottom: 1.1rem;
        }
        .feature-card h3 { font-size: 1.15rem; font-weight: 700; margin-bottom: 0.5rem; }
        .feature-card p { font-size: 0.94rem; color: var(--text-muted); }

        /* Footer */
        footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 2rem 6%;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      </style>
    </head>
    <body>
      <nav>
        <div class="brand">
          <div class="brand-icon">☁</div>
          <span>CloudScale<span style="color:#2563eb">.azure</span></span>
        </div>
        <div class="nav-right">
          <span class="pill"><span class="dot"></span> Cluster Healthy</span>
        </div>
      </nav>

      <main class="container">
        <section class="hero">
          <span class="tag">Microsoft Azure Cloud Architecture</span>
          <h1>Resilient, Load-Balanced <br/><span class="gradient-text">Node.js Infrastructure</span></h1>
          <p>Engineered with multi-VM redundancy, Nginx reverse proxying, PM2 zero-downtime clustering, and Azure Standard Load Balancer.</p>
          <div class="btn-group">
            <button class="btn btn-primary" onclick="pingCluster()">⚡ Ping Load Balancer</button>
            <a href="/api/status" target="_blank" class="btn btn-secondary">View JSON Telemetry ↗</a>
          </div>
        </section>

        <section class="dashboard">
          <div class="dash-header">
            <div>
              <div class="dash-title">Live Instance Telemetry</div>
              <div class="dash-sub">Click "Ping Load Balancer" to see traffic route across backend VMs in real time</div>
            </div>
            <div style="font-size:0.85rem; font-weight:600; color:#2563eb;" id="pingCount">Requests Sent: 1</div>
          </div>

          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-label">Active Backend Node</div>
              <div class="stat-val highlight" id="nodeName">${hostname}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Response Latency</div>
              <div class="stat-val" id="latency">12 ms</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">System Uptime</div>
              <div class="stat-val" id="uptime">${uptime} mins</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Routing Protocol</div>
              <div class="stat-val">HTTP / Nginx</div>
            </div>
          </div>

          <div class="log-box">
            <span id="logText">✔ Initial request served by <strong>${hostname}</strong></span>
            <span id="logTime">${new Date().toLocaleTimeString()}</span>
          </div>
        </section>

        <section>
          <div class="section-title">
            <h2>Production Stack Overview</h2>
            <p>How incoming user traffic securely reaches this application</p>
          </div>

          <div class="features">
            <div class="feature-card">
              <div class="icon-wrap">⚖️</div>
              <h3>Azure Load Balancer</h3>
              <p>Distributes Layer-4 TCP/HTTP traffic across healthy backend Virtual Machines using health probes on port 80.</p>
            </div>
            <div class="feature-card">
              <div class="icon-wrap">🔀</div>
              <h3>Nginx Reverse Proxy</h3>
              <p>Acts as the edge gateway on each Linux VM, forwarding public port 80 requests internally to Node.js on port 3000.</p>
            </div>
            <div class="feature-card">
              <div class="icon-wrap">🚀</div>
              <h3>PM2 Process Daemon</h3>
              <p>Monitors the Express runtime continuously and triggers instant automatic recovery on crashes or VM reboots.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        Architected & Deployed by <strong>Muhammad Abdullah</strong> &bull; Cloud Computing Lab (Azure VMs + Nginx + Load Balancer)
      </footer>

      <script>
        let count = 1;
        async function pingCluster() {
          const start = performance.now();
          try {
            const res = await fetch('/api/status');
            const data = await res.json();
            const ms = Math.max(1, Math.round(performance.now() - start));
            count++;

            document.getElementById('nodeName').textContent = data.hostname;
            document.getElementById('latency').textContent = ms + ' ms';
            document.getElementById('uptime').textContent = data.uptimeMins + ' mins';
            document.getElementById('pingCount').textContent = 'Requests Sent: ' + count;
            document.getElementById('logText').innerHTML = '✔ Request #' + count + ' served by <strong>' + data.hostname + '</strong> (' + data.freeMemMB + ' MB free RAM)';
            document.getElementById('logTime').textContent = data.timestamp;
          } catch (err) {
            document.getElementById('logText').textContent = '✖ Error reaching backend node';
          }
        }
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});