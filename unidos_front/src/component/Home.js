
import Inicio from "./Inicio"
import Welcome from "./Greeting"
export default function Home(props) {
    const { greeting, setUser, setGreeting, user } = props
    return <>

        {greeting ?
            <Welcome user={user} />
            :
            <Inicio data={[setGreeting, setUser]} />}
    </>
}