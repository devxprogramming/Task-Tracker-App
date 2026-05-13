import React, { useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [apiChoice, setApiChoice] = useState('gemini');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState('');
  const [inlineError, setInlineError] = useState({ age: false, symptoms: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult('');

    // Form validation
    const hasAgeError = !age;
    const hasSymptomsError = !symptoms.trim();
    setInlineError({ age: hasAgeError, symptoms: hasSymptomsError });

    if (hasAgeError || hasSymptomsError || !gender) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/symptom', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ gender, age, symptoms, apiChoice }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>LaVida Health Buddy 😎</title>
        <meta name="description" content="LaVida Health Buddy symptom checker" />
        <link rel="icon" href="/download.png" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>LaVida Health Buddy 😎</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className={styles.input}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              min="1"
              max="99"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={`${styles.input} ${inlineError.age ? styles.inputError : ''}`}
              placeholder="1-99"
            />
            {inlineError.age && <span className={styles.errorText}>Age is required</span>}
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="symptoms">Symptoms</label>
            <textarea
              id="symptoms"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className={`${styles.input} ${inlineError.symptoms ? styles.inputError : ''}`}
              placeholder="Describe your symptoms..."
            />
            {inlineError.symptoms && <span className={styles.errorText}>Symptoms are required</span>}
          </div>

          <div className={styles.inputGroup}>
            <label>API Provider</label>
            <div className={styles.radioGroup}>
              <label>
                <input
                  type="radio"
                  value="gemini"
                  checked={apiChoice === 'gemini'}
                  onChange={() => setApiChoice('gemini')}
                /> Gemini
              </label>
              <label>
                <input
                  type="radio"
                  value="openrouter"
                  checked={apiChoice === 'openrouter'}
                  onChange={() => setApiChoice('openrouter')}
                /> OpenRouter
              </label>
            </div>
          </div>

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? 'Checking...' : 'Check Symptoms'}
          </button>
        </form>

        {loading && (
          <div className={styles.loadingContainer}>
            <p>Loading possible Conditions</p>
            <img src="/loading.gif" alt="Loading..." className={styles.spinner} />
          </div>
        )}

        {error && (
          <div className={styles.errorPanel}>
            {error}
          </div>
        )}

        {result && (
          <div className={styles.resultContainer}>
            {result.split('\n').map((paragraph, index) => (
              paragraph.trim() && <p key={index} className={styles.resultParagraph}>{paragraph}</p>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
