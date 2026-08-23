import { useState } from "react"
import { GrInstagram } from "react-icons/gr";
import { RiYoutubeLine } from "react-icons/ri";
import Swal from "sweetalert2"
export default function Inicio(props) {

    const {data} = props
    const [setGreeting,setUser] = data

    
    const [register ,setRegister] = useState(
            {
                rd_unidos:false,
                unidospodcast:false,
                renuevosdealabanza:false,
                renuevos_youtube:false,

            });
    const handleClick = (e)=>{
        e.currentTarget.classList.add("clicked")
        const name = e.currentTarget.id
        
        setRegister((prev)=>{
            return {
            ...prev,
            [name]: true
            }
        })
    }
    const handleSubmit = async (e)=>{
            e.preventDefault()
            const obj = Object.fromEntries(new FormData(e.target).entries())
            const keys = Object.keys(register)
            let id = null
            let bandera = Object.values(register).some((value,i ) => {
                if(!value){
                  id = i;
                    return true;
                }
                else{

                    return false
                }


            })
            

            if(bandera){
                Swal.fire({
                    title:"Error",
                    text:"Debes seguir a " + keys[id],
                    icon:"error"
                })
                return 
            }
          
            //llamar al servidor 
            //await fetch()
            try{
                
                await fetch(`${process.env.REACT_APP_URL_SERVER}/Users`,{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(obj)
                })
                  
            setUser({...obj})
            setGreeting(true)
            }catch(e){
                 Swal.fire({
                    title:"Error",
                    text:"Vuelve a intenetar",
                    icon:"error"
                }).then(()=>{
                console.log(e)
                })
            }
            //redidirgir ala felicitacion
             
            

            


    }

    return <div className={`container`}>
        <div className="logo"></div>
        <div className="card">
            <form onSubmit={handleSubmit}>
                <div>
                    <div><label>Ingresa tu nombre:</label></div>
                    <input name="name" maxLength="12" required />
                </div>
                <div>
                    <div><label>Ingresa tu apellido:</label></div>
                    <input name="lastname" maxLength="12" required/>
                </div>
                <div>
                    <div><label>Ingresa la ciudad:</label></div>
                    <input name="city" maxLength="21" required/>
                </div>

                <div className="c-btns">
                    <div>
                        <a target="_blank"  id="rd_unidos" onClick={handleClick} rel="noreferrer" href="https://www.instagram.com/rd_unidos?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" ><GrInstagram/> @rd_unidos</a>
                        <a target="_blank"  id="unidospodcast" onClick={handleClick} rel="noreferrer" lassName="Unidos_podcast" href="https://www.youtube.com/@UNIDOSPODCAST-b3q"><RiYoutubeLine/> @unidospodcast</a>
                    </div>
                    <div> 
                       
                        <a target="_blank" id="renuevosdealabanza" onClick={handleClick} rel="noreferrer"  href="https://www.instagram.com/renuevosdealabanza?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" ><GrInstagram/> @renuevosdealabanza</a>
                        <a target="_blank" id="renuevos_youtube" onClick={handleClick} rel="noreferrer"  href="https://www.youtube.com/@ministeriorenuevosdealaban5260" ><RiYoutubeLine/> @renuevos_youtube</a>
                    </div>
                </div>
                <button>Registrarse</button>
            </form>
        </div>
    </div>

}