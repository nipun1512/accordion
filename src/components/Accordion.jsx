import { useState } from 'react';
import accordionData from './data';
import '../App.css';

const Accordion = () => {
  const [selected, setSelected] = useState();
  
  return (
    <div className='items-container'>{
      accordionData.map((data)=>
      <div className='items' key={data.id}>
        {data.id}. {data.question} <br></br>
        <span className='plusButton' onClick={
          ()=>{
            setSelected(data.id);
          }
        }>+</span>
        {selected==data.id?<div>{data.answer}</div>:''}
        </div>
        )
      }
    </div>
  );
};

export default Accordion;
