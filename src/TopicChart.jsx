// client/src/TopicChart.jsx
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Register Chart.js components (Required for v3+)
ChartJS.register(ArcElement, Tooltip, Legend);

const TopicChart = ({ sessions }) => {
  // 1. Process data: Group total minutes by topic
  const topicData = {};

  sessions.forEach((session) => {
    const topic = session.topic;
    // If topic exists, add duration; otherwise, start at 0 + duration
    topicData[topic] = (topicData[topic] || 0) + session.duration;
  });

  // 2. Format data for Chart.js
  const data = {
    labels: Object.keys(topicData), // e.g., ['Python', 'React']
    datasets: [
      {
        label: 'Minutes Learned',
        data: Object.values(topicData), // e.g., [120, 60]
        backgroundColor: [
          '#FF6384', // Red
          '#36A2EB', // Blue
          '#FFCE56', // Yellow
          '#4BC0C0', // Teal
          '#9966FF', // Purple
          '#FF9F40', // Orange
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto' }}>
      <h3>Skill Distribution</h3>
      {sessions.length > 0 ? (
        <Pie data={data} />
      ) : (
        <p>No data to display yet.</p>
      )}
    </div>
  );
};

export default TopicChart;