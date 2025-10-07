import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useRef } from "react";
import "../styles/ChartHoverCard.css";

function ChartHoverCard({ type, icon, title }) {
  const chartRef = useRef(null);

  const downloadAsPNG = async () => {
    if (chartRef.current) {
      try {
        const canvas = await html2canvas(chartRef.current);
        const link = document.createElement('a');
        link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.png`;
        link.href = canvas.toDataURL();
        link.click();
      } catch (error) {
        console.error('Error downloading PNG:', error);
      }
    }
  };

  const downloadAsPDF = async () => {
    if (chartRef.current) {
      try {
        const canvas = await html2canvas(chartRef.current);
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

        pdf.save(`${title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
      } catch (error) {
        console.error('Error downloading PDF:', error);
      }
    }
  };

  return (
    <div className="chart-hover-card" ref={chartRef}>
      <div className="chart-icon">
        <img src={icon} alt={title} />
      </div>
      <h4>{title}</h4>
      <div className="chart-actions">
        <button onClick={downloadAsPNG} className="download-btn png">
          Download PNG
        </button>
        <button onClick={downloadAsPDF} className="download-btn pdf">
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default ChartHoverCard;
