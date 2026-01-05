import { useState } from 'react';
import '../styles/TripPlanner1.css';
import logo from '../assets/tp.jpg'; 

function TripPlanner() {
        const [budget, setBudget] = useState(4000);
  const [days, setDays] = useState(4);
  const [people, setPeople] = useState(3);

  const plans = [
    {
      title: 'Premium Plan',
      icon: '💎',
      destination: 'Indonesia (Bali)',
      totalCost: 2580,
      color: '#a5d8ff',
      breakdown: {
        flight: 600,
        hotel: 960,
        food: 420,
        transport: 240,
        activities: 360,
      },
    },
    {
      title: 'Balanced Plan',
      icon: '⚖️',
      destination: 'Thailand (Bangkok)',
      totalCost: 2360,
      color: '#d0ebff',
      breakdown: {
        flight: 500,
        hotel: 840,
        food: 420,
        transport: 240,
        activities: 360,
      },
    },
    {
      title: 'Budget Saver',
      icon: '💰',
      destination: 'India (Delhi)',
      totalCost: 1960,
      color: '#e9fac8',
      breakdown: {
        flight: 400,
        hotel: 720,
        food: 360,
        transport: 180,
        activities: 300,
      },
    },
  ];

  const adjustValue = (setter, value, min, max, step = 100) => {
    setter(prev => {
      const next = prev + value;
      if (next < min) return min;
      if (next > max) return max;
      return next;
    });
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">
          <span className="plane">✈️</span>TRIP BREAK
        </div>
        <h2>Smart trip planning based on your budget, time, and group size</h2>
      </header>

      <section className="planner-section">
        <h3>Plan Your Trip</h3>

        <div className="inputs-grid">
          <div className="input-group">
            <label>Budget (USD)</label>
            <div className="number-control">
              <button onClick={() => adjustValue(setBudget, -100, 500, 10000)}>-</button>
              <span>{budget}</span>
              <button onClick={() => adjustValue(setBudget, 100, 500, 10000)}>+</button>
            </div>
          </div>

          <div className="input-group">
            <label>Days</label>
            <div className="number-control">
              <button onClick={() => adjustValue(setDays, -1, 3, 30, 1)}>-</button>
              <span>{days}</span>
              <button onClick={() => adjustValue(setDays, 1, 3, 30, 1)}>+</button>
            </div>
          </div>

          <div className="input-group">
            <label>People</label>
            <div className="number-control">
              <button onClick={() => adjustValue(setPeople, -1, 1, 10, 1)}>-</button>
              <span>{people}</span>
              <button onClick={() => adjustValue(setPeople, 1, 1, 10, 1)}>+</button>
            </div>
          </div>
        </div>

        <button className="plan-button">✨ Plan My Trip</button>
      </section>

      <section className="results-section">
        <h2>Recommended Trip Plans</h2>

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div key={index} className="plan-card" style={{ backgroundColor: plan.color }}>
              <div className="plan-header">
                <span className="plan-icon">{plan.icon}</span>
                <h3>{plan.title}</h3>
              </div>

              <p className="destination">{plan.destination}</p>
              <p className="duration">
                {days} days · {people} people
              </p>

              <div className="total-cost">
                Total Trip Cost: <strong>${plan.totalCost}</strong>
              </div>

              <details className="breakdown">
                <summary>View Cost Breakdown</summary>
                <ul>
                  <li>✈️ Flight: ${plan.breakdown.flight}</li>
                  <li>🏨 Hotel: ${plan.breakdown.hotel}</li>
                  <li>🍽️ Food: ${plan.breakdown.food}</li>
                  <li>🚕 Transport: ${plan.breakdown.transport}</li>
                  <li>🎭 Activities: ${plan.breakdown.activities}</li>
                </ul>
              </details>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>Powered by FastAPI · Designed with React</p>
      </footer>
    </div>
  );
}


export default TripPlanner;
