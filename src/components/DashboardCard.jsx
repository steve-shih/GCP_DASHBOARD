import React, { useRef, useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export const DashboardCard = ({ 
  title, 
  value, 
  unit, 
  trend, 
  trendUpIsGood = true,
  data, 
  isMultiLine = false,
  color = '#3b82f6', 
  annotationEn, 
  annotationZh,
  icon: Icon
}) => {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({ datasets: [] });

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    // Create Canvas Gradients for a professional look
    const ctx = chart.ctx;
    
    const createGradient = (hexColor) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 200);
      gradient.addColorStop(0, `${hexColor}55`); // 33% opacity
      gradient.addColorStop(1, `${hexColor}00`); // 0% opacity
      return gradient;
    };

    let datasets = [];
    let labels = [];

    if (isMultiLine) {
      labels = data[0].data.map(d => d.time);
      datasets = data.map((series) => ({
        label: series.label,
        fill: true,
        data: series.data.map(d => d.value),
        borderColor: series.color,
        backgroundColor: createGradient(series.color),
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHoverBackgroundColor: '#fff',
        borderWidth: 2,
      }));
    } else {
      labels = data.map(d => d.time);
      datasets = [
        {
          label: title,
          fill: true,
          data: data.map(d => d.value),
          borderColor: color,
          backgroundColor: createGradient(color),
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: '#fff',
          borderWidth: 2,
        },
      ];
    }

    setChartData({ labels, datasets });
  }, [data, isMultiLine, color, title]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        display: isMultiLine,
        position: 'top',
        align: 'end',
        labels: { 
          color: '#94a3b8', 
          font: { family: 'JetBrains Mono', size: 10 },
          boxWidth: 10,
          usePointStyle: true,
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        titleFont: { family: 'JetBrains Mono', size: 12 },
        bodyColor: '#cbd5e1',
        bodyFont: { family: 'JetBrains Mono', size: 12 },
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: true,
        position: 'right',
        min: 0,
        grid: {
          color: 'rgba(255, 255, 255, 0.03)',
          drawBorder: false,
        },
        ticks: {
          color: '#64748b',
          font: { family: 'JetBrains Mono', size: 10 },
          maxTicksLimit: 5,
        }
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
  };

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-title">
            {Icon && <Icon size={16} color={color} />}
            {title}
          </div>
          <div className="card-value">
            {value} <span className="card-unit">{unit}</span>
          </div>
        </div>
        <div className={`trend-badge ${trend >= 0 ? (trendUpIsGood ? 'trend-up' : 'trend-down') : (trendUpIsGood ? 'trend-down' : 'trend-up')}`}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend).toFixed(1)}%
        </div>
      </div>
      
      <div className="chart-container">
        {chartData.datasets.length > 0 && <Line ref={chartRef} data={chartData} options={options} />}
      </div>

      <div className="annotation-box">
        <div className="annotation-en">{annotationEn}</div>
        <div className="annotation-zh">{annotationZh}</div>
      </div>
    </div>
  );
};
