import React, { useState } from 'react';

const CodePractice = () => {
  const [code, setCode] = useState('// Write your JavaScript code here\nconsole.log("Hello, World!");');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const runCode = () => {
    setOutput('');
    setError('');
    
    // Create a custom console to capture output
    const logs = [];
    const customConsole = {
      log: (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      },
      error: (...args) => {
        logs.push('ERROR: ' + args.map(arg => String(arg)).join(' '));
      },
      warn: (...args) => {
        logs.push('WARNING: ' + args.map(arg => String(arg)).join(' '));
      }
    };

    try {
      // Create a function with custom console
      const func = new Function('console', code);
      func(customConsole);
      setOutput(logs.join('\n') || 'Code executed successfully (no output)');
    } catch (err) {
      setError(err.toString());
    }
  };

  const clearCode = () => {
    setCode('// Write your JavaScript code here\n');
    setOutput('');
    setError('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>JavaScript Code Practice</h1>
        <p style={styles.subtitle}>Write and run JavaScript code in real-time</p>
      </div>

      <div style={styles.editorSection}>
        <div style={styles.editorHeader}>
          <span style={styles.editorLabel}>Code Editor</span>
          <div style={styles.buttonGroup}>
            <button onClick={runCode} style={{...styles.button, ...styles.runButton}}>
              ▶ Run Code
            </button>
            <button onClick={clearCode} style={{...styles.button, ...styles.clearButton}}>
              🗑 Clear
            </button>
          </div>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={styles.textarea}
          placeholder="Write your JavaScript code here..."
          spellCheck="false"
        />
      </div>

      <div style={styles.outputSection}>
        <div style={styles.outputHeader}>
          <span style={styles.outputLabel}>Output</span>
        </div>
        <div style={styles.outputBox}>
          {error && (
            <div style={styles.errorOutput}>
              <strong>Error:</strong><br />
              {error}
            </div>
          )}
          {!error && output && (
            <pre style={styles.successOutput}>{output}</pre>
          )}
          {!error && !output && (
            <div style={styles.placeholderOutput}>
              Run your code to see the output here...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    margin: '0 0 10px 0',
    color: '#333',
    fontSize: '32px',
    fontWeight: '600',
  },
  subtitle: {
    margin: '0',
    color: '#666',
    fontSize: '16px',
  },
  editorSection: {
    marginBottom: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  editorHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    backgroundColor: '#2c3e50',
    color: '#fff',
  },
  editorLabel: {
    fontSize: '14px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
  },
  button: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  runButton: {
    backgroundColor: '#27ae60',
    color: '#fff',
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    color: '#fff',
  },
  textarea: {
    width: '100%',
    minHeight: '300px',
    padding: '16px',
    border: 'none',
    fontSize: '14px',
    fontFamily: 'Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
    lineHeight: '1.6',
    resize: 'vertical',
    outline: 'none',
    backgroundColor: '#282c34',
    color: '#abb2bf',
    boxSizing: 'border-box',
  },
  outputSection: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  },
  outputHeader: {
    padding: '12px 16px',
    backgroundColor: '#34495e',
    color: '#fff',
  },
  outputLabel: {
    fontSize: '14px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  outputBox: {
    minHeight: '150px',
    padding: '16px',
    backgroundColor: '#f8f9fa',
  },
  errorOutput: {
    color: '#e74c3c',
    fontFamily: 'Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
    fontSize: '14px',
    lineHeight: '1.6',
    padding: '12px',
    backgroundColor: '#fee',
    borderRadius: '4px',
    border: '1px solid #fcc',
  },
  successOutput: {
    color: '#27ae60',
    fontFamily: 'Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
    fontSize: '14px',
    lineHeight: '1.6',
    margin: '0',
    padding: '12px',
    backgroundColor: '#efe',
    borderRadius: '4px',
    border: '1px solid #cfc',
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
  },
  placeholderOutput: {
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: '40px 20px',
  },
};

export default CodePractice;
