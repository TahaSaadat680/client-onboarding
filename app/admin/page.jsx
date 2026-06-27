"use client";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { Users, CheckCircle, Clock, XCircle, RefreshCw, LogOut, LayoutDashboard } from "lucide-react";

const STATUS_COLORS = { Approved: '#34d399', Pending: '#fbbf24', Rejected: '#f87171' };

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div style={{ background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px 14px', fontSize: '13px' }}>
      <p style={{ color: '#e2e8f0', fontWeight: 600 }}>{label || payload[0].name}</p>
      <p style={{ color: payload[0].color || '#60a5fa' }}>{payload[0].value} {payload[0].name === 'count' ? 'clients' : ''}</p>
    </div>
  );
  return null;
};

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/admin/login");
    else if (status === "authenticated") fetchClients();
  }, [status]);

  const fetchClients = async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res  = await fetch("/api/admin/clients");
      const data = await res.json();
      if (data.success) setClients(data.clients);
    } catch (e) { console.error(e); }
    finally { setLoading(false); setRefreshing(false); }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await fetch("/api/admin/clients", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus })
      });
      fetchClients(true);
    } catch (e) { console.error(e); }
  };

  const { total, approved, pending, rejected, statusData, servicesData } = useMemo(() => {
    const approved  = clients.filter(c => c.status === 'Approved').length;
    const pending   = clients.filter(c => c.status === 'Pending').length;
    const rejected  = clients.filter(c => c.status === 'Rejected').length;
    const total     = clients.length;

    const statusData = [
      { name: 'Approved', value: approved, color: '#34d399' },
      { name: 'Pending',  value: pending,  color: '#fbbf24' },
      { name: 'Rejected', value: rejected, color: '#f87171' },
    ].filter(d => d.value > 0);

    const svcMap = {};
    clients.forEach(c => { const s = c.service || 'Unknown'; svcMap[s] = (svcMap[s] || 0) + 1; });
    const servicesData = Object.entries(svcMap)
      .map(([name, count]) => ({ name: name.length > 14 ? name.slice(0, 14) + '…' : name, count }))
      .sort((a, b) => b.count - a.count).slice(0, 6);

    return { total, approved, pending, rejected, statusData, servicesData };
  }, [clients]);

  if (status === "loading" || loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: 'var(--bg)' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="ad-spinner" />
        <p style={{ marginTop: '16px', color: 'var(--text-2)', fontSize: '14px' }}>Loading dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="ad-root">
      {/* ─── Topbar ─────────────────────────────────── */}
      <header className="ad-topbar">
        <div className="ad-topbar-left">
          <div className="ad-topbar-logo">SK</div>
          <div>
            <h2 className="ad-topbar-title">Admin Dashboard</h2>
            <p className="ad-topbar-sub">SourceKode Solutions</p>
          </div>
        </div>
        <div className="ad-topbar-right">
          <button
            onClick={() => fetchClients(true)}
            className="ad-icon-btn"
            disabled={refreshing}
            title="Refresh"
          >
            <RefreshCw size={16} className={refreshing ? 'ad-spin' : ''} />
            <span>{refreshing ? 'Refreshing…' : 'Refresh'}</span>
          </button>
          <Link href="/" className="ad-icon-btn" title="View site">
            <LayoutDashboard size={16} />
            <span>View Site</span>
          </Link>
          <button onClick={() => signOut()} className="ad-signout-btn" title="Sign out">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* ─── Main ───────────────────────────────────── */}
      <main className="ad-main">

        {/* ─── KPI Cards ────────────────────────────── */}
        <div className="ad-kpi-grid">
          {[
            { icon: <Users size={22}/>,        label: 'Total Registrations', val: total,    color: '#3b82f6', bg: 'rgba(59,130,246,0.1)'  },
            { icon: <Clock size={22}/>,         label: 'Pending Review',      val: pending,  color: '#f59e0b', bg: 'rgba(245,158,11,0.1)'  },
            { icon: <CheckCircle size={22}/>,   label: 'Approved Clients',    val: approved, color: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
            { icon: <XCircle size={22}/>,       label: 'Rejected',            val: rejected, color: '#ef4444', bg: 'rgba(239,68,68,0.1)'   },
          ].map(k => (
            <div key={k.label} className="ad-kpi-card glass" style={{ borderTop: `3px solid ${k.color}` }}>
              <div className="ad-kpi-icon" style={{ background: k.bg, color: k.color }}>{k.icon}</div>
              <div>
                <p className="ad-kpi-label">{k.label}</p>
                <h3 className="ad-kpi-val">{k.val}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* ─── Charts ───────────────────────────────── */}
        <div className="ad-charts-row">
          {/* Donut */}
          <div className="ad-chart-card glass">
            <div className="ad-chart-head">
              <h3 className="ad-chart-title">Application Status</h3>
              <span className="ad-chart-badge">{total} total</span>
            </div>
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%" cy="50%"
                    innerRadius={70} outerRadius={110}
                    paddingAngle={4} dataKey="value" stroke="none"
                  >
                    {statusData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" iconSize={8} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="ad-empty">No data yet</div>
            )}
          </div>

          {/* Bar */}
          <div className="ad-chart-card glass">
            <div className="ad-chart-head">
              <h3 className="ad-chart-title">Top Requested Services</h3>
              <span className="ad-chart-badge">{servicesData.length} services</span>
            </div>
            {servicesData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={servicesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-2)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--text-2)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                  <Bar dataKey="count" radius={[6,6,0,0]} barSize={32}>
                    {servicesData.map((_, i) => (
                      <Cell key={i} fill={['#3b82f6','#8b5cf6','#10b981','#f59e0b','#ec4899','#14b8a6'][i % 6]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="ad-empty">No data yet</div>
            )}
          </div>
        </div>

        {/* ─── Table ────────────────────────────────── */}
        <div className="ad-table-card glass">
          <div className="ad-chart-head" style={{ padding: '24px 28px', borderBottom: '1px solid var(--border)' }}>
            <h3 className="ad-chart-title">Client Applications</h3>
            <span className="ad-chart-badge">{clients.length} records</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="ad-table">
              <thead>
                <tr>
                  {['Date','Name','Company','Service','Email','Country','Status'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {clients.map(c => {
                  const sc = STATUS_COLORS[c.status] || '#fbbf24';
                  return (
                    <tr key={c._id}>
                      <td className="ad-td-muted">{new Date(c.createdAt).toLocaleDateString('en-GB')}</td>
                      <td><span className="ad-name-pill">{c.fullName}</span></td>
                      <td>{c.company || '—'}</td>
                      <td>{c.service || '—'}</td>
                      <td className="ad-td-muted">{c.email}</td>
                      <td>{c.country || '—'}</td>
                      <td>
                        <select
                          value={c.status}
                          onChange={e => handleStatusChange(c._id, e.target.value)}
                          className="ad-status-select"
                          style={{ color: sc, borderColor: `${sc}44`, background: `${sc}12` }}
                        >
                          <option value="Pending"  style={{background:'#0d1117',color:'white'}}>⏳ Pending</option>
                          <option value="Approved" style={{background:'#0d1117',color:'white'}}>✅ Approved</option>
                          <option value="Rejected" style={{background:'#0d1117',color:'white'}}>❌ Rejected</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
                {clients.length === 0 && (
                  <tr>
                    <td colSpan="7" className="ad-empty-row">No client applications found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* ─── Styles ─────────────────────────────────── */}
      <style dangerouslySetInnerHTML={{__html:`
        .ad-root {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text-1);
          display: flex;
          flex-direction: column;
        }

        /* Topbar */
        .ad-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          height: 64px;
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 50;
          flex-shrink: 0;
        }
        .ad-topbar-left { display:flex;align-items:center;gap:14px; }
        .ad-topbar-logo {
          width:38px;height:38px;border-radius:10px;
          background:linear-gradient(135deg,#3b82f6,#8b5cf6);
          display:flex;align-items:center;justify-content:center;
          font-size:13px;font-weight:800;color:white;
        }
        .ad-topbar-title { font-size:16px;font-weight:700;line-height:1; }
        .ad-topbar-sub   { font-size:12px;color:var(--text-2);margin-top:2px; }

        .ad-topbar-right { display:flex;align-items:center;gap:8px; }
        .ad-icon-btn {
          display:flex;align-items:center;gap:6px;
          padding:8px 14px;border-radius:8px;
          background:transparent;border:1px solid var(--border);
          color:var(--text-2);font-size:13px;font-weight:500;
          cursor:pointer;transition:all 0.2s;font-family:inherit;
          text-decoration:none;
        }
        .ad-icon-btn:hover { background:var(--surface-2);color:var(--text-1);border-color:rgba(255,255,255,0.15); }
        .ad-signout-btn {
          display:flex;align-items:center;gap:6px;
          padding:8px 14px;border-radius:8px;
          background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);
          color:#f87171;font-size:13px;font-weight:500;
          cursor:pointer;transition:all 0.2s;font-family:inherit;
        }
        .ad-signout-btn:hover { background:rgba(239,68,68,0.15); }
        .ad-spin { animation: spin 1s linear infinite; }

        /* Main */
        .ad-main {
          flex: 1;
          padding: 28px 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 1600px;
          width: 100%;
          margin: 0 auto;
        }

        /* KPI */
        .ad-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .ad-kpi-card {
          padding: 20px 22px;
          display: flex;
          align-items: center;
          gap: 16px;
          border-radius: 14px;
          transition: transform 0.25s;
        }
        .ad-kpi-card:hover { transform: translateY(-3px); }
        .ad-kpi-icon {
          width: 48px; height: 48px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ad-kpi-label { font-size:12px;color:var(--text-2);margin-bottom:4px;font-weight:500; }
        .ad-kpi-val   { font-size:2rem;font-weight:800;line-height:1; }

        /* Charts */
        .ad-charts-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .ad-chart-card {
          border-radius: 14px;
          overflow: hidden;
          padding: 24px 24px 16px;
        }
        .ad-chart-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .ad-chart-title { font-size:15px;font-weight:700; }
        .ad-chart-badge {
          font-size:12px;padding:4px 10px;border-radius:50px;
          background:var(--surface-2);color:var(--text-2);border:1px solid var(--border);
        }
        .ad-empty {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-3);
          font-size: 14px;
        }

        /* Table */
        .ad-table-card { border-radius:14px;overflow:hidden; }
        .ad-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        .ad-table thead tr {
          border-bottom: 1px solid var(--border);
        }
        .ad-table th {
          padding: 13px 16px;
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text-3);
          text-transform: uppercase;
          white-space: nowrap;
        }
        .ad-table tbody tr {
          border-bottom: 1px solid var(--border);
          transition: background 0.15s;
        }
        .ad-table tbody tr:last-child { border-bottom: none; }
        .ad-table tbody tr:hover { background: rgba(255,255,255,0.02); }
        .ad-table td { padding: 14px 16px; vertical-align: middle; }
        .ad-td-muted { color: var(--text-2); font-size: 13px; }
        .ad-name-pill {
          font-weight: 600;
        }
        .ad-status-select {
          padding: 6px 10px;
          border-radius: 20px;
          border: 1px solid;
          font-weight: 700;
          font-size: 12px;
          cursor: pointer;
          outline: none;
          font-family: inherit;
          appearance: none;
          min-width: 110px;
          text-align: center;
        }
        .ad-empty-row {
          text-align: center;
          color: var(--text-3);
          padding: 48px !important;
          font-size: 14px;
        }

        /* Spinner */
        .ad-spinner {
          width: 36px; height: 36px;
          border: 3px solid rgba(59,130,246,0.2);
          border-top-color: #3b82f6;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin: 0 auto;
        }

        /* Responsive */
        @media(max-width: 1100px) {
          .ad-kpi-grid  { grid-template-columns: repeat(2, 1fr); }
          .ad-charts-row { grid-template-columns: 1fr; }
        }
        @media(max-width: 700px) {
          .ad-topbar { padding: 0 16px; }
          .ad-main   { padding: 16px; }
          .ad-kpi-grid { grid-template-columns: 1fr 1fr; }
          .ad-topbar-right .ad-icon-btn span { display:none; }
          .ad-signout-btn span { display:none; }
        }
        @media(max-width: 480px) {
          .ad-kpi-grid { grid-template-columns: 1fr; }
        }
      `}} />
    </div>
  );
}
