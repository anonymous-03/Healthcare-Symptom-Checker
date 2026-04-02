import React, { useState } from 'react';
import SymptomForm from './components/symptomForm';
function App() {
  const [data, setData] = useState(null);

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial' }}>
      <h1>Symptom Checker</h1>
      <SymptomForm onResult={setData} />
      
      {data && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px' }}>
          <h3>Possible Conditions:</h3>
          <ul>{data.conditions.map((c, i) => <li key={i}>{c}</li>)}</ul>
          
          <h3>Recommended Next Steps:</h3>
          <ul>{data.nextSteps.map((s, i) => <li key={i}>{s}</li>)}</ul>
          
          <p style={{ color: 'red', fontWeight: 'bold' }}>Disclaimer: {data.disclaimer}</p>
        </div>
      )}
    </div>
  );
}

export default App;