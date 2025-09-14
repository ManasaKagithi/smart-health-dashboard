import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function WaterChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/water')
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const chartData = {
    labels: data.map((row, i) => `Sample ${i + 1}`),
    datasets: [
      {
        label: 'Turbidity',
        data: data.map(row => parseFloat(row.Turbidity)),
        borderColor: 'blue',
        fill: false
      },
      {
        label: 'pH',
        data: data.map(row => parseFloat(row.pH)),
        borderColor: 'green',
        fill: false
      }
    ]
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>📈 Water Quality Trends</h2>
      <Line data={chartData} />
    </div>
  );
}
