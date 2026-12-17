
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { apiRequest, jsonBody } from '../api';
import { useAuth } from '../context/AuthContext';
import './MyReports.css';

const wasteTypes = ['Household', 'Plastic', 'Construction', 'Other'];

function MyReports() {
  const { token } = useAuth();
  const location = useLocation();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');
  const [editingId, setEditingId] = useState('');

  const [editForm, setEditForm] = useState({
    area: '',
    landmark: '',
    description: '',
    wasteType: '',
  });

  useEffect(() => {
    let active = true;

    apiRequest('/reports/my-reports', { token })
      .then((result) => {
        if (active) setReports(result);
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
  }, [token]);

  function startEditing(report) {
    setEditingId(report._id);

    setEditForm({
      area: report.area,
      landmark: report.landmark,
      description: report.description,
      wasteType: report.wasteType,
    });

    setError('');
  }

  async function saveEdit(event) {
    event.preventDefault();

    setBusy(editingId);
    setError('');

    try {
      const result = await apiRequest(`/reports/${editingId}`, {
        token,
        method: 'PATCH',
        body: jsonBody(editForm),
      });

      setReports((items) =>
        items.map((item) =>
          item._id === editingId ? result.report : item
        )
      );

      setEditingId('');
      setNotice('Report updated successfully.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy('');
    }
  }

  async function deleteReport(id) {
    if (!window.confirm('Delete this report?')) return;

    setBusy(id);
    setError('');

    try {
      await apiRequest(`/reports/${id}`, {
        token,
        method: 'DELETE',
      });

      setReports((items) => items.filter((item) => item._id !== id));
      setNotice('Report deleted successfully.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy('');
    }
  }

  return (
    <main className="my-reports-page">
      <div className="my-reports-container">
        <div className="my-reports-header">
          <div>
            <span className="page-eyebrow">YOUR ACTIVITY</span>
            <h1>My Reports</h1>
            <p>View and track reports you have submitted.</p>
          </div>

          <Link to="/report-garbage" className="new-report-button">
            ＋ New Report
          </Link>
        </div>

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

        {loading ? (
          <p className="loading-message" role="status">
            Loading your reports...
          </p>
        ) : reports.length === 0 ? (
          <div className="empty-reports">
            <div className="empty-icon" aria-hidden="true">♻</div>
            <h2>No Reports Yet</h2>
            <p>
              Your submitted reports will appear here with their latest status.
            </p>
            <Link to="/report-garbage" className="report-now-button">
              Report Garbage
            </Link>
          </div>
        ) : (
          <div className="reports-list">
            {reports.map((report) => (
              <article className="report-item" key={report._id}>
                <div className="report-item-heading">
                  <div>
                    <span className="waste-type">{report.wasteType}</span>
                    <h2>{report.area}</h2>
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

                <p className="report-date">
                  Reported {new Date(report.date).toLocaleDateString()}
                </p>

                {report.status === 'Reported' &&
                editingId === report._id ? (
                  <form className="edit-report-form" onSubmit={saveEdit}>
                    <label>
                      Area
                      <input
                        required
                        minLength={2}
                        maxLength={120}
                        value={editForm.area}
                        onChange={(event) =>
                          setEditForm({
                            ...editForm,
                            area: event.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Landmark
                      <input
                        required
                        minLength={2}
                        maxLength={160}
                        value={editForm.landmark}
                        onChange={(event) =>
                          setEditForm({
                            ...editForm,
                            landmark: event.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Waste Type
                      <select
                        required
                        value={editForm.wasteType}
                        onChange={(event) =>
                          setEditForm({
                            ...editForm,
                            wasteType: event.target.value,
                          })
                        }
                      >
                        {wasteTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Description
                      <textarea
                        required
                        minLength={10}
                        maxLength={1000}
                        value={editForm.description}
                        onChange={(event) =>
                          setEditForm({
                            ...editForm,
                            description: event.target.value,
                          })
                        }
                      />
                    </label>

                    <div className="report-actions">
                      <button
                        className="action-button"
                        type="submit"
                        disabled={busy === report._id}
                      >
                        {busy === report._id ? 'Saving...' : 'Save changes'}
                      </button>

                      <button
                        className="action-button secondary-action"
                        type="button"
                        onClick={() => setEditingId('')}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : report.status === 'Reported' ? (
                  <div className="report-actions">
                    <button
                      className="action-button"
                      type="button"
                      onClick={() => startEditing(report)}
                    >
                      Edit
                    </button>

                    <button
                      className="action-button delete-action"
                      type="button"
                      disabled={busy === report._id}
                      onClick={() => deleteReport(report._id)}
                    >
                      {busy === report._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyReports;
