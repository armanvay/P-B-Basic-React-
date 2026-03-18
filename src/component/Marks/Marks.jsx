import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const Marks = ({ marsksPromes }) => {
    const marskDataRes =use(marsksPromes)
    const marskData=marskDataRes.data
   
    //Data Prosecing 
    const marsDataChart=marskData.map(studentData =>{
        const student = {
          id: studentData.id,
          name: studentData.name,
          English: studentData.marks.English,
          Math: studentData.marks.Math,
          Science: studentData.marks.Science,
        };
        const avg=(student.English +student.Math+student.Science)/3;
        student.avg=avg



        return student
    })
  
  return (
    <div>
        <BarChart  width={900} height={500} data={marsDataChart}>
            <XAxis dataKey={'name'}></XAxis>
            <YAxis></YAxis>
            <Bar dataKey={'avg'} fill='green'></Bar>
            <Bar dataKey={'English'} fill='red'></Bar>

        </BarChart>
      
    </div>
  );
};

export default Marks;