import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

import { Pie } from 'react-chartjs-2';

// Register required elements
ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Delivered', 'Processing', 'Shipped','Cancelled'],
  datasets: [
    {
      label: 'Orders',
      data: [12, 19, 63,67],
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56','#3fbd0d'],
    },
  ],
};

const options = { responsive: true, 
  maintainAspectRatio: false, // Important for custom height 
};

function PieChart() {
  return <Pie data={data}  options={options}/>;
}

export default PieChart;
