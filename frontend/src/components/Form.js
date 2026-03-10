import React, { useState } from "react";
import axios from "axios";

function Form({ setResult }) {

  const [form, setForm] = useState({
    name: "",
    role: "",
    skills: "",
    experience: "",
    education: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    setLoading(true);

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/generate",
        form
      );

      setResult(res.data);

    } catch (error) {

      alert("Error generating resume");

    }

    setLoading(false);
  };

  return (

    <div className="form-card">

      <input
        name="name"
        placeholder="Your Name"
        onChange={handleChange}
      />

      <input
        name="role"
        placeholder="Target Job Role"
        onChange={handleChange}
      />

      <textarea
        name="skills"
        placeholder="Skills (Python, AI, React...)"
        onChange={handleChange}
      />

      <textarea
        name="experience"
        placeholder="Work Experience"
        onChange={handleChange}
      />

      <textarea
        name="education"
        placeholder="Education"
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>

        {loading ? "Generating..." : "Generate Resume"}

      </button>

    </div>
  );
}

export default Form;