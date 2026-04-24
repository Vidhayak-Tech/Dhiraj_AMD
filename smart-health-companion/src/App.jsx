import { useState, useEffect } from 'react';
import { getCurrentContext, getAIRecommendations, getNearbyHealthyOptions } from './mockAI';

function App() {
  const [context, setContext] = useState(null);
  const [nudges, setNudges] = useState([]);
  const [foodMap, setFoodMap] = useState([]);
  const [healthScore, setHealthScore] = useState(84); // Simulated score

  useEffect(() => {
    // Load initial context and AI suggestions
    const currentContext = getCurrentContext();
    setContext(currentContext);
    setNudges(getAIRecommendations(currentContext));
    setFoodMap(getNearbyHealthyOptions());
  }, []);

  if (!context) return null;

  return (
    <div className="app-container">
      {/* Header & Health Score */}
      <header className="app-header">
        <h1 className="header-title">Lumi Health</h1>
        <p className="header-subtitle">Your AI Food Companion</p>
        
        <div className="health-score-container">
          <div>
            <div className="score-label">Current Health Score</div>
            <div style={{ fontSize: '0.85rem', marginTop: '4px', opacity: 0.8 }}>
              Based on recent choices & consistency
            </div>
          </div>
          <div className="score-value">{healthScore}</div>
        </div>
      </header>

      <main className="content-area">
        {/* Proactive Nudges Feed */}
        <section>
          <h2 className="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m13 2-2 2.5h3L11 22l2-2.5h-3L13 2z" />
            </svg>
            Live Insights
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {nudges.map(nudge => (
              <div key={nudge.id} className={`nudge-card ${nudge.severity === 'warning' ? 'warning' : ''}`}>
                <div className="nudge-header">
                  <span className="nudge-context">{nudge.context}</span>
                  <span className="nudge-time">{nudge.time}</span>
                </div>
                <p className="nudge-message">{nudge.message}</p>
                <div className="actions">
                  <button className="btn btn-primary">{nudge.actionLabel}</button>
                  <button className="btn btn-outline">Dismiss</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Food Environment Map */}
        <section>
          <h2 className="section-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Food Environment Map
          </h2>
          
          <div className="food-map-list">
            {foodMap.map(food => (
              <div key={food.id} className="food-item">
                <div className="food-info">
                  <h4>{food.name}</h4>
                  <p>{food.distance} away</p>
                </div>
                <div className="match-score">
                  {food.matchScore} Match
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
