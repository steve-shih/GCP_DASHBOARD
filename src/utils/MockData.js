// This is a mock generator that mimics GCP Monitoring API responses.
// In a real environment, replace these with fetch calls to Google Cloud Monitoring API
// using the Google Cloud SDK or REST API with Service Account credentials.

export const generateTimeSeriesData = (points = 24, min = 0, max = 100) => {
  const data = [];
  let currentValue = min + (max - min) / 2;
  
  for (let i = 0; i < points; i++) {
    // Add some random walk noise
    const change = (Math.random() - 0.5) * ((max - min) * 0.2);
    currentValue = Math.max(min, Math.min(max, currentValue + change));
    
    // Format timestamp HH:mm
    const d = new Date();
    d.setHours(d.getHours() - (points - i));
    const timeString = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    data.push({ time: timeString, value: currentValue.toFixed(2) });
  }
  return data;
};

// Placeholders for real API integration
export const fetchGcpMetrics = async (projectId, metricType) => {
  /*
  Example Real Implementation:
  const authClient = await auth.getClient();
  const client = new monitoring.MetricServiceClient({authClient});
  const request = {
    name: client.projectPath(projectId),
    filter: `metric.type="${metricType}"`,
    interval: {
      startTime: { seconds: Date.now() / 1000 - 3600 },
      endTime: { seconds: Date.now() / 1000 },
    },
  };
  const [timeSeries] = await client.listTimeSeries(request);
  return parseGcpResponse(timeSeries);
  */
  
  // Returning mock data for now
  return new Promise(resolve => {
    setTimeout(() => resolve(generateTimeSeriesData()), 500);
  });
};
