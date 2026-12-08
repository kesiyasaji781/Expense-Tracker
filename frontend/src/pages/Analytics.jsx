import React, { useState, useEffect } from 'react';
import api from '../services/api';
import MonthSelector from '../components/MonthSelector';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Analytics = () => {
  const now = new Date();
  const [selectedPeriod, setSelectedPeriod] = useState({
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  });
  const [dailyData, setDailyData] = useState([]);
  const [loading, setLoading] = useState(true);

  const { month, year } = selectedPeriod;
  const monthLabel = new Date(year, month - 1, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  useEffect(() => {
    let active = true;
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const res = await api.get('/analytics/daily', { params: { month, year } });
        if (active) setDailyData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchAnalytics();
    return () => { active = false; };
  }, [month, year]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/20 pb-4">
        <h1 className="text-2xl font-bold text-white tracking-wide">Analytics</h1>
        <MonthSelector
          month={month}
          year={year}
          onChange={(nextMonth, nextYear) => setSelectedPeriod({ month: nextMonth, year: nextYear })}
        />
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white tracking-wide">
            Daily Income vs Expenses ({monthLabel})
          </h3>
          {loading && dailyData.length > 0 && (
            <span className="text-sm text-gray-300">Updating...</span>
          )}
        </div>
        {loading && dailyData.length === 0 ? (
          <div className="h-96 flex items-center justify-center text-white">Loading analytics...</div>
        ) : (
          <div className={`h-96 transition-opacity duration-200 ${loading ? 'opacity-60' : 'opacity-100'}`}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(tick) => tick.split('-')[2]} 
                  stroke="rgba(255,255,255,0.7)"
                />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip 
                  formatter={(value) => `₹${value}`}
                  contentStyle={{ borderRadius: '12px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Legend wrapperStyle={{ color: '#fff' }} />
                <Line type="monotone" dataKey="expense" name="Expenses" stroke="#f472b6" strokeWidth={3} dot={{ r: 4, fill: '#f472b6' }} activeDot={{ r: 6, fill: '#f472b6' }} />
                <Line type="monotone" dataKey="income" name="Income" stroke="#4ade80" strokeWidth={3} dot={{ r: 4, fill: '#4ade80' }} activeDot={{ r: 6, fill: '#4ade80' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
