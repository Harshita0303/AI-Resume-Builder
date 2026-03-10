import React from "react";

function Result({ result }) {

  return (

    <div className="result-container">

      <div className="result-box">

        <h2>Generated Resume</h2>

        <pre>{result.resume}</pre>

      </div>

      <div className="result-box">

        <h2>Cover Letter</h2>

        <pre>{result.cover_letter}</pre>

      </div>

    </div>

  );
}

export default Result;