import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';
import data from "../data/data.json";
import { useState } from 'react';

const CustomTooltip = ({ active, payload, coordinate }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        position: 'absolute',
        left: coordinate.x - 25,
        borderRadius: '6px',
        backgroundColor: 'black',
        color: 'white',
        fontSize: '12px',
        padding: '2px 5px',
        pointerEvents: 'none',
        width:'42px'
      }}>
        {payload[0].value} €
      </div>
    );
  }
  return null;
};

const TinyBarChart = () => {
    const [activeIndex, setActiveIndex] = useState(null);
    const [activeIndex2, setActiveIndex2] = useState(null);
  return (
    <ResponsiveContainer width="100%" aspect={1.8}>
      <BarChart data={data}>
        <XAxis dataKey="day" stroke="hsl(28, 10%, 53%)" tickLine={false} axisLine={false} />
        <Tooltip cursor={false} content={<CustomTooltip />} position={{ y: 0 }}
        // separator="" labelFormatter={() => ''} formatter={(value) => [value + ' €', '']} wrapperStyle={{width:50}} contentStyle={{borderRadius:"6px", backgroundColor:"black", color:"white", fontSize:"12px", padding:"2px", paddingLeft:"5px"}} itemStyle={{color:"white"}}
         />
        <Bar
          dataKey="amount"
          fill="hsl(10, 79%, 65%)"
          radius={[6, 6, 0, 0]}
          onMouseEnter={(_, index) => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(null)}
          
          onClick={(_, index) => setActiveIndex2(prev => prev === index ? null : index)}
        >
          {data.map((_, index) => (
            <Cell
              key={index}
              fill={index === activeIndex2 ? 'rgb(168, 177, 255)' : index === activeIndex ? 'rgb(255, 181, 168)' : 'hsl(10, 79%, 65%)' }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default TinyBarChart;