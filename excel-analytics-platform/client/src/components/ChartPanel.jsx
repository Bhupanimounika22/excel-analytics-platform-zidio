import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis, YAxis
} from 'recharts';

// Helper to convert 2D array (from Excel) to array of objects for Recharts
function arrayToObjects(data) {
  if (!data || data.length < 2) return [];
  const headers = data[0];
  return data.slice(1).map(row => {
    const obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  });
}

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#8b5cf6', '#ec4899', '#0891b2', '#f43f5e', '#10b981', '#3b82f6', '#ef4444'];

function ChartPanel({ data }) {
  const [chartType, setChartType] = useState('bar');
  const [xColumn, setXColumn] = useState('');
  const [yColumn, setYColumn] = useState('');
  const [showColumnSelector, setShowColumnSelector] = useState(false);

  const chartData = arrayToObjects(data);
  const columns = data && data.length > 0 ? data[0] : [];

  // Auto-select first two columns if not set
  React.useEffect(() => {
    if (columns.length >= 2 && !xColumn && !yColumn) {
      setXColumn(columns[0]);
      setYColumn(columns[1]);
    }
  }, [columns, xColumn, yColumn]);

  if (!chartData.length) return <div className="no-data">No data to visualize.</div>;
  if (columns.length < 2) return <div className="no-data">Not enough columns for charting.</div>;

  const isNumericArray = (arr) => arr.every(val => typeof val === 'number' && !isNaN(val));

  // Check suitability for each chart type
  let suitable = true;
  let reason = '';
  
  if (chartType === 'pie' || chartType === 'doughnut') {
    if (columns.length !== 2) {
      suitable = false;
      reason = 'Pie/Doughnut chart requires exactly two columns.';
    } else {
      const yVals = chartData.map(row => row[yColumn]);
      if (!isNumericArray(yVals)) {
        suitable = false;
        reason = 'Pie/Doughnut chart requires the second column to be numeric.';
      }
    }
  } else {
    const yVals = chartData.map(row => row[yColumn]);
    if (!isNumericArray(yVals)) {
      suitable = false;
      reason = 'This chart type requires the Y-axis column to be numeric.';
    }
  }

  const downloadChart = async (format) => {
    const chartElement = document.querySelector('.chart-container');
    if (!chartElement) return;

    try {
      const canvas = await html2canvas(chartElement);
      if (format === 'png') {
        const link = document.createElement('a');
        link.download = `${chartType}-chart.png`;
        link.href = canvas.toDataURL();
        link.click();
      } else if (format === 'pdf') {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF();
        const imgWidth = 210;
        const pageHeight = 295;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }

        pdf.save(`${chartType}-chart.pdf`);
      }
    } catch (error) {
      console.error('Error downloading chart:', error);
    }
  };

  if (!suitable) {
    return (
      <div className="chart-error">
        <h3>Cannot display a {chartType} chart for this data</h3>
        <p>{reason}</p>
        <button onClick={() => setShowColumnSelector(!showColumnSelector)}>
          Select Different Columns
        </button>
      </div>
    );
  }

  const renderChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    };

    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xColumn} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={yColumn} fill="#2563eb" />
          </BarChart>
        );
      
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xColumn} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={yColumn} stroke="#16a34a" strokeWidth={2} />
          </LineChart>
        );
      
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xColumn} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey={yColumn} stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
          </AreaChart>
        );
      
      case 'scatter':
        return (
          <ScatterChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xColumn} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Scatter dataKey={yColumn} fill="#f59e0b" />
          </ScatterChart>
        );
      
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={chartData}
              dataKey={yColumn}
              nameKey={xColumn}
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#f59e0b"
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        );
      
      case 'doughnut':
        return (
          <PieChart>
            <Pie
              data={chartData}
              dataKey={yColumn}
              nameKey={xColumn}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              fill="#f59e0b"
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        );
      
      default:
        return <div>Chart type not supported</div>;
    }
  };

  return (
    <div className="chart-panel">
      <div className="chart-controls">
        <div className="chart-type-selector">
          <label>Chart Type:</label>
          <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
            <option value="bar">Bar Chart</option>
            <option value="line">Line Chart</option>
            <option value="area">Area Chart</option>
            <option value="scatter">Scatter Plot</option>
            <option value="pie">Pie Chart</option>
            <option value="doughnut">Doughnut Chart</option>
          </select>
        </div>

        <div className="column-selector">
          <label>X-Axis:</label>
          <select value={xColumn} onChange={(e) => setXColumn(e.target.value)}>
            {columns.map((col, i) => (
              <option key={i} value={col}>{col}</option>
            ))}
          </select>
          
          <label>Y-Axis:</label>
          <select value={yColumn} onChange={(e) => setYColumn(e.target.value)}>
            {columns.map((col, i) => (
              <option key={i} value={col}>{col}</option>
            ))}
          </select>
        </div>

        <div className="export-buttons">
          <button onClick={() => downloadChart('png')} className="export-btn png">
            📷 PNG
          </button>
          <button onClick={() => downloadChart('pdf')} className="export-btn pdf">
            📄 PDF
          </button>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          {renderChart()}
        </ResponsiveContainer>
      </div>

      <div className="chart-info">
        <p><strong>Data:</strong> {chartData.length} rows, {columns.length} columns</p>
        <p><strong>Chart:</strong> {chartType.charAt(0).toUpperCase() + chartType.slice(1)} showing {xColumn} vs {yColumn}</p>
      </div>
    </div>
  );
}

export default ChartPanel; 