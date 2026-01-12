import { useState, useEffect } from 'react';
import { Chart } from 'primereact/chart';
import { Card } from 'primereact/card';

export const IngresosChart = () => {
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});

    useEffect(() => {

        const data = {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Ingresos ($ MXN)',
                    backgroundColor: '#0ea5e9',
                    borderColor: '#0ea5e9',
                    data: [6500, 5900, 8000, 8100, 5600, 9500]
                }
            ]
        };

        const options = {
            maintainAspectRatio: false,
            aspectRatio: 0.9,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        };

        setChartData(data);
        setChartOptions(options);
    }, []);

    return (
        <Card title="Ingresos Semestrales" className="shadow-sm h-full">
            <Chart type="bar" data={chartData} options={chartOptions} className="h-75" />
        </Card>
    );
};