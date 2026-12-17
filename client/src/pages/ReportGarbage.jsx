
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiRequest, jsonBody } from '../api';
import './ReportGarbage.css';

function ReportGarbage() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const report = {
      area: String(formData.get('area') || '').trim(),
      landmark: String(formData.get('landmark') || '').trim(),
      description: String(formData.get('description') || '').trim(),
      wasteType: String(formData.get('wasteType') || ''),
    };

    setError('');
    setBusy(true);

    try {
      await apiRequest('/reports', {
        token,
        method: 'POST',
        body: jsonBody(report),
      });

      navigate('/my-reports', {
        replace: true,
        state: {
          notice: 'Report submitted successfully.',
        },
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="report-page">
      <div className="report-card">
        <div className="report-icon">♻</div>

        <h1>Report Garbage</h1>

        <p className="report-subtitle">
          Help us keep your surroundings clean
        </p>

        {error && (
          <p className="form-message error-message" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="report-group">
            <label htmlFor="area">Area</label>
            <input
              type="text"
              id="area"
              name="area"
              placeholder="Enter area name"
              minLength={2}
              maxLength={120}
              required
            />
          </div>

          <div className="report-group">
            <label htmlFor="landmark">Landmark</label>
            <input
              type="text"
              id="landmark"
              name="landmark"
              placeholder="Enter nearby landmark"
              minLength={2}
              maxLength={160}
              required
            />
          </div>

          <div className="report-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the garbage issue"
              minLength={10}
              maxLength={1000}
              required
            />
          </div>

          <div className="report-group">
            <label htmlFor="wasteType">Waste Type</label>
            <select
              id="wasteType"
              name="wasteType"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select waste type
              </option>
              <option value="Household">Household</option>
              <option value="Plastic">Plastic</option>
              <option value="Construction">Construction</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            className="report-button"
            disabled={busy}
          >
            {busy ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportGarbage;
