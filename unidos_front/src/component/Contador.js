import { useState,useEffect } from "react";
const fetchData = async (setData) => {
      const resp = await fetch(`${process.env.REACT_APP_URL_SERVER}/Users`)
      const data = await resp.json()
      setData(data.res)
}
function Contador() {
  const [data ,setData] =  useState(true)
  const [reRender,setRerender] =  useState(false)
useEffect(()=>{
 const intervalo = setInterval(() => {
    setRerender(!reRender)
  }, 1000 * 60);

  const getData = async () => {
    await fetchData(setData);
  };

  getData();

  return () => {
    clearInterval(intervalo);
  };
},[setData,reRender])

  return (
        <div className="panel-contador-p">
    <div className="panel-contador">
      <h2>Contador</h2>
      <div className="numero">
        {
         data.length
        }
      </div>

    </div>

        </div>
  );
}

export default Contador;
