import React, { useState } from 'react';
import axios from 'axios';

const SymptomForm = ({ onResult }) => {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/analyze', { symptoms });
      onResult(res.data);
    } catch (err) {
      alert("Error fetching analysis");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        style={{ width: '100%', height: '100px' }}
        placeholder="Describe your symptoms (e.g., persistent dry cough and mild fever)..."
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        required
      />
      <button type="submit" disabled={loading} style={{ marginTop: '10px' }}>
        {loading ? "Analyzing..." : "Check Symptoms"}
      </button>
    </form>
  );
};

export default SymptomForm;