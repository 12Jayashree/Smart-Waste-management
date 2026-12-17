
import React, { useEffect, useState } from 'react';
import { apiRequest, jsonBody } from '../api';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

const statuses = ['Reported', 'In Progress', 'Collected'];

const nextStatus = {
  Reported: 'In Progress',
  'In Progress': 'Collected',
};

function AdminDashboard() {
  const { user, token } = useAuth();

  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    reported: 0,
    inProgress: 0,
    collected: 0,
  });

  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');

    const query = filter
      ? `?status=${encodeURIComponent(filter)}`
      : '';

    Promise.all([
      apiRequest(`/admin/reports${query}`, { token }),
      apiRequest('/admin/stats', { token }),
    ])
      .then(([reportList, reportStats]) => {
        if (!active) return;

        setReports(reportList);
        setStats(reportStats);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filter, token]);

  async function updateStatus(report, status) {
    setBusy(report._id);
    setError('');
    setNotice('');

    try {
      const result = await apiRequest(
        `/admin/reports/${report._id}/status`,
        {
          token,
          method: 'PATCH',
          body: jsonBody({ status }),
        }
      );

      setReports((items) =>
        items.map((item) =>
          item._id === report._id ? result.report : item
        )
      );

      const refreshedStats = await apiRequest('/admin/stats', {
        token,
      });

      setStats(refreshedStats);
      setNotice('Report status updated.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy('');
    }
  }

  async function deleteReport(id) {
    if (!window.confirm('Permanently delete this report?')) return;

    setBusy(id);
    setError('');
    setNotice('');

    try {
      await apiRequest(`/admin/reports/${id}`, {
        token,
        method: 'DELETE',
      });

      setReports((items) =>
        items.filter((item) => item._id !== id)
      );

      const refreshedStats = await apiRequest('/admin/stats', {
        token,
      });

      setStats(refreshedStats);
      setNotice('Report deleted.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy('');
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-container">
        <header className="admin-header">
          <div>
            <span className="page-eyebrow">ADMINISTRATION</span>
            <h1>Admin Dashboard</h1>
            <p>Manage reports and track waste collection progress.</p>
          </div>

          <span className="admin-greeting">
            Signed in as {user?.name || 'Admin'}
          </span>
        </header>

        {error && (
          <p className="form-message error-message" role="alert">
            {error}
          </p>
        )}

        {!error && notice && (
          <p className="form-message success-message" role="status">
            {notice}
          </p>
        )}

        <section className="admin-stats" aria-label="Report statistics">
          <StatCard label="Total Reports" value={stats.total} busy={loading} />
          <StatCard label="Reported" value={stats.reported} tone="reported" busy={loading} />
          <StatCard label="In Progress" value={stats.inProgress} tone="progress" busy={loading} />
          <StatCard label="Collected" value={stats.collected} tone="collected" busy={loading} />
        </section>

        <section className="admin-reports">
          <div className="admin-reports-heading">
            <div>
              <h2>All Waste Reports</h2>
              <p>
                {loading
                  ? 'Loading reports...'
                  : `${reports.length} ${reports.length === 1 ? 'report' : 'reports'} shown`}
              </p>
            </div>

            <label className="status-filter">
              Filter by status
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="">All statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {loading ? (
            <p className="loading-message" role="status">
              Loading reports...
            </p>
          ) : reports.length === 0 ? (
            <div className="admin-empty">
              <div aria-hidden="true">♻</div>
              <h3>No Reports Available</h3>
              <p>
                {filter
                  ? 'No reports match this status.'
                  : 'Submitted waste reports will appear here.'}
              </p>
            </div>
          ) : (
            <div className="admin-report-list">
              {reports.map((report) => (
                <article className="admin-report-card" key={report._id}>
                  <div className="admin-report-heading">
                    <div>
                      <span className="waste-type">{report.wasteType}</span>
                      <h3>{report.area}</h3>
                    </div>

                    <span
                      className={`report-status status-${report.status
                        .toLowerCase()
                        .replace(' ', '-')}`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <p><strong>Landmark:</strong> {report.landmark}</p>
                  <p>{report.description}</p>

                  <div className="admin-report-meta">
                    <span>
                      Reported by {report.reportedBy?.name || 'User'}
                    </span>
                    <span>
                      {new Date(report.date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="admin-report-actions">
                    <label>
                      Update status
                      <select
                        value={report.status}
                        disabled={
                          !nextStatus[report.status] ||
                          busy === report._id
                        }
                        onChange={(event) =>
                          updateStatus(report, event.target.value)
                        }
                      >
                        <option value={report.status}>
                          {report.status}
                        </option>

                        {nextStatus[report.status] && (
                          <option value={nextStatus[report.status]}>
                            {nextStatus[report.status]}
                          </option>
                        )}
                      </select>
                    </label>

                    <button
                      className="action-button delete-action"
                      type="button"
                      disabled={busy === report._id}
                      onClick={() => deleteReport(report._id)}
                    >
                      {busy === report._id ? 'Saving...' : 'Delete'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function StatCard({ label, value, tone = '', busy }) {
  return (
    <article className={`stat-card ${tone}`}>
      <h2>{label}</h2>
      <p>{busy ? '—' : value}</p>
    </article>
  );
}

export default AdminDashboard;
