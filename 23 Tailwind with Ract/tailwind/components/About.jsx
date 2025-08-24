import { useState } from 'react';
import OldCounter from './ClickCounter';

const About = () => {
  const [toDosList, setToDosList] = useState([]);

  return (
    <>
      <div className="text-3xl">We are proCodrr</div>
      <button
        onClick={() =>
          import('../data').then((module) => setToDosList(module.toDos))
        }
        className="bg-blue-500 px-2 py-1 text-sm cursor-pointer rounded-full text-white"
      >
        Load Data
      </button>
      <ul>
        {toDosList.map((toDo, index) => {
          return <li key={index}>{toDo.title}</li>;
        })}
      </ul>
    </>
  );
};

export default About;
