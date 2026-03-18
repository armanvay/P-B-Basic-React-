import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
const reschartsData=[
  {
    "id": 101,
    "name": "Abir Hasan",
    "physics": 85,
    "chemistry": 78,
    "math": 92,
    "total": 255,
    "status": "Pass"
  },
  {
    "id": 102,
    "name": "Saira Akter",
    "physics": 92,
    "chemistry": 88,
    "math": 95,
    "total": 275,
    "status": "Pass"
  },
  {
    "id": 103,
    "name": "Tanvir Ahmed",
    "physics": 45,
    "chemistry": 52,
    "math": 48,
    "total": 145,
    "status": "Pass"
  },
  {
    "id": 104,
    "name": "Mehnaz Islam",
    "physics": 76,
    "chemistry": 81,
    "math": 79,
    "total": 236,
    "status": "Pass"
  },
  {
    "id": 105,
    "name": "Rahul Das",
    "physics": 32,
    "chemistry": 40,
    "math": 35,
    "total": 107,
    "status": "Fail"
  },
  {
    "id": 106,
    "name": "Nusrat Jahan",
    "physics": 88,
    "chemistry": 90,
    "math": 84,
    "total": 262,
    "status": "Pass"
  },
  {
    "id": 107,
    "name": "Ariful Islam",
    "physics": 67,
    "chemistry": 72,
    "math": 70,
    "total": 209,
    "status": "Pass"
  },
  {
    "id": 108,
    "name": "Fahim Shahriar",
    "physics": 95,
    "chemistry": 85,
    "math": 98,
    "total": 278,
    "status": "Pass"
  },
  {
    "id": 109,
    "name": "Ishrat Eva",
    "physics": 58,
    "chemistry": 62,
    "math": 60,
    "total": 180,
    "status": "Pass"
  },
  {
    "id": 110,
    "name": "Zayan Khan",
    "physics": 81,
    "chemistry": 79,
    "math": 83,
    "total": 243,
    "status": "Pass"
  }
]

const Rechart = () => {
    return (
      <div>
        <LineChart width={1200} height={500} data={reschartsData}>
          <XAxis dataKey={"name"}></XAxis>
          <YAxis dataKey={"total"}></YAxis>
          <Line dataKey="math" stroke="green"></Line>

          <Line dataKey="chemistry" stroke="purple"></Line>
          <Line dataKey="physics"></Line>
        </LineChart>
      </div>
    );
};

export default Rechart;