import { useState, useEffect } from 'react';
import { Activity, Cpu, Server, Globe, AlertTriangle, Clock, LayoutDashboard, Settings, Bell, Search, Cloud } from 'lucide-react';
import { DashboardCard } from './components/DashboardCard';
import { fetchGcpMetrics, generateTimeSeriesData } from './utils/MockData';
import './index.css';

function App() {
  const [metrics, setMetrics] = useState({
    cpu: generateTimeSeriesData(24, 30, 85),
    memory: generateTimeSeriesData(24, 60, 95),
    latencyP50: generateTimeSeriesData(24, 50, 100),
    latencyP90: generateTimeSeriesData(24, 100, 200),
    latencyP99: generateTimeSeriesData(24, 200, 400),
    errors: generateTimeSeriesData(24, 0, 5),
    ingress: generateTimeSeriesData(24, 100, 1000),
    egress: generateTimeSeriesData(24, 50, 500)
  });

  // Simulate real-time updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const updateData = (dataArray, min, max) => {
          const newArray = [...dataArray.slice(1)];
          const lastVal = parseFloat(newArray[newArray.length - 1].value);
          const change = (Math.random() - 0.5) * ((max - min) * 0.1);
          let newVal = Math.max(min, Math.min(max, lastVal + change));
          
          const d = new Date();
          const timeString = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          newArray.push({ time: timeString, value: newVal.toFixed(2) });
          return newArray;
        };

        return {
          cpu: updateData(prev.cpu, 30, 85),
          memory: updateData(prev.memory, 60, 95),
          latencyP50: updateData(prev.latencyP50, 50, 100),
          latencyP90: updateData(prev.latencyP90, 100, 200),
          latencyP99: updateData(prev.latencyP99, 200, 400),
          errors: updateData(prev.errors, 0, 5),
          ingress: updateData(prev.ingress, 100, 1000),
          egress: updateData(prev.egress, 50, 500)
        };
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getCurrentVal = (dataArray) => dataArray[dataArray.length - 1].value;

  const latencyData = [
    { label: 'P99', data: metrics.latencyP99, color: '#ef4444' }, // Red
    { label: 'P90', data: metrics.latencyP90, color: '#f59e0b' }, // Yellow
    { label: 'P50', data: metrics.latencyP50, color: '#10b981' }  // Green
  ];

  return (
    <div className="app-layout">
      {/* Sidebar Layout */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Activity size={24} color="#fff" />
          </div>
          GCP Monitor
        </div>
        <ul className="nav-menu">
          <li className="nav-item active"><LayoutDashboard size={18} /> Dashboards</li>
          <li className="nav-item"><Cloud size={18} /> GKE Clusters</li>
          <li className="nav-item"><AlertTriangle size={18} /> Alerts</li>
          <li className="nav-item" style={{ marginTop: 'auto' }}><Settings size={18} /> Settings</li>
        </ul>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            <div className="env-selector">
              <Cloud size={14} color="#3b82f6" />
              steve-k8s-cluster (asia-east1-a)
            </div>
          </div>
          <div className="topbar-right">
            <div className="time-picker">
              <Clock size={14} /> Last 24 Hours
            </div>
            <Search size={18} color="#94a3b8" style={{ cursor: 'pointer' }} />
            <Bell size={18} color="#94a3b8" style={{ cursor: 'pointer' }} />
          </div>
        </header>

        {/* Scrollable Dashboard Area */}
        <div className="dashboard-scroll">
          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-label">Active GKE Nodes</span>
              <span className="stat-num">3</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Running Pods</span>
              <span className="stat-num">42</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Requests (24h)</span>
              <span className="stat-num">1.2M</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">System Status</span>
              <span className="stat-num" style={{ color: '#10b981' }}>Healthy</span>
            </div>
          </div>

          <div className="dashboard-grid">
            <DashboardCard
              title="CPU Utilization"
              value={getCurrentVal(metrics.cpu)}
              unit="%"
              trend={2.4}
              trendUpIsGood={false}
              data={metrics.cpu}
              color="#3b82f6"
              icon={Cpu}
              annotationEn="Monitors the processing load across all GKE nodes. High usage may trigger pod autoscaling."
              annotationZh="監控所有 GKE 節點的處理器負載。當使用率過高時，可能需要觸發 Pod 自動擴展 (HPA)。"
            />
            
            <DashboardCard
              title="Memory Usage"
              value={getCurrentVal(metrics.memory)}
              unit="%"
              trend={-1.2}
              trendUpIsGood={false}
              data={metrics.memory}
              color="#8b5cf6"
              icon={Server}
              annotationEn="Tracks RAM consumption. Sustained high memory can lead to OOM (Out of Memory) kills."
              annotationZh="追蹤記憶體消耗狀態。若記憶體持續滿載，可能會導致系統強制終止服務 (OOMKilled)。"
            />

            <DashboardCard
              title="Response Latency (PR 50/90/99)"
              value={getCurrentVal(metrics.latencyP99)}
              unit="ms (P99)"
              trend={15.3}
              trendUpIsGood={false}
              data={latencyData}
              isMultiLine={true}
              color="#10b981"
              icon={Clock}
              annotationEn="Measures P50/P90/P99 percentiles. P99 shows the worst-case experience for 1% of users."
              annotationZh="監測 P50/P90/P99 百分位數 (PR值)。科技公司必看 P99，代表最慢的 1% 用戶之最差體驗。"
            />

            <DashboardCard
              title="5xx Error Rate"
              value={getCurrentVal(metrics.errors)}
              unit="%"
              trend={-0.5}
              trendUpIsGood={false}
              data={metrics.errors}
              color="#ef4444"
              icon={AlertTriangle}
              annotationEn="Percentage of failed server requests (e.g. 502/504). Should ideally be near 0%."
              annotationZh="伺服器發生錯誤 (如 502/504 當機) 的請求比例。正常情況下應保持在接近 0%。"
            />

            <DashboardCard
              title="Network Ingress"
              value={getCurrentVal(metrics.ingress)}
              unit="MB/s"
              trend={8.7}
              trendUpIsGood={true}
              data={metrics.ingress}
              color="#0ea5e9"
              icon={Globe}
              annotationEn="Volume of incoming traffic. Sudden spikes might indicate a DDoS attack or viral traffic."
              annotationZh="流入系統的網路流量總量。若瞬間異常飆高，需警覺是否為惡意攻擊 (DDoS) 或爆紅流量。"
            />
            
            <DashboardCard
              title="Network Egress"
              value={getCurrentVal(metrics.egress)}
              unit="MB/s"
              trend={4.2}
              trendUpIsGood={true}
              data={metrics.egress}
              color="#f59e0b"
              icon={Globe}
              annotationEn="Volume of outgoing traffic. High egress usually directly impacts cloud billing costs."
              annotationZh="流出系統的網路流量總量。通常雲端費用的計價重點都在流出流量，需嚴格控管以節省成本。"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
