import { useState, useEffect } from "react";
import { PiArrowCircleLeftFill } from "react-icons/pi";
import { PiArrowCircleRightFill } from "react-icons/pi";
const fetchData = async (setData) => {
  const resp = await fetch(`${process.env.REACT_APP_URL_SERVER}/Users`)
  const data = await resp.json()
  setData(data.res)
}
const DIVIDI = 7
function Contador() {
  const [data, setData] = useState(true)
  const [persona, setPersonas] = useState(false)
  const [index, setIndex] = useState(1)
  const [margen, setMargen] = useState(0)
  const [reRender, setRerender] = useState(false)
  const handleClick = (e) => {
    const id = parseInt(e.currentTarget.id)
    if (id === 0) {
      if (index === 1) {
        return
      }
      setIndex((prev) => {
        return prev - 1
      })
      movePreview(id)
      return
    }
    //ala derecha
    if (index >= (data.length / DIVIDI)) {
      return
    }
    setIndex((prev) => {
      return prev + 1
    })

    
    movePreview(id)
  }
  const movePreview = (id)=>{
    const preview = document.querySelector(".preview")
    const child = preview.children[0]
    const gap = 0.02 * preview.clientWidth
    const move = child.clientWidth + gap +5 +1

    setMargen((prev)=>{
      if(id===0){
         return prev + move
       
      }
       return prev - move
    })
  }
  useEffect(() => {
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
  }, [setData, reRender])

  return (
    <div className="panel-contador-p">
      <header className="app-header">
  <nav>
    <ul className="nav-list">
      <li>
        <button
          className="nav-btn"
          onClick={() => setPersonas(false)}
        >
          Contador
        </button>
      </li>

      <li>
        <button
          className="nav-btn"
          onClick={() => setPersonas(true)}
        >
          Ver personas
        </button>
      </li>
    </ul>
  </nav>
</header>
      {
        persona ?
          <div className="contenedor-table">
            <table>
              <thead>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Ciudad</th>
              </thead>
              <tbody>
                {
                  data.map((value, i) => {

                    if (i < ((index - 1) * DIVIDI) || i >= (index * DIVIDI)) {
                      return ""
                    }
                    return <tr key={i} className={i % 2 === 0 ? "color" : ""}>
                      <td>{value.name}</td>
                      <td>{value.lastname}</td>
                      <td>{value.city}</td>
                    </tr>
                  })
                }
              </tbody>
            </table>
            <div className="c-btns-preview">
              <div id="0" onClick={handleClick}>
                <PiArrowCircleLeftFill/>
              </div>
              <div id="1" onClick={handleClick}>
                <PiArrowCircleRightFill/>
              </div>
             
            </div>
             <div className="c-preview">
                <div style={{
                    marginLeft:margen
                }}
                className="preview">
                  {

                    data.map((value, i) => {
                      const cantidad = Math.ceil(data.length / DIVIDI)
                      if (i >= cantidad) return ""
                      return <div>
                        {
                          i + 1
                        }
                      </div>
                    })
                  }
                </div>
              </div>
          </div>
          :
          <div className="panel-contador">
            <h2>Contador</h2>
            <div className="numero">
              {
                data.length
              }
            </div>

          </div>
      }


    </div>
  );
}

export default Contador;
