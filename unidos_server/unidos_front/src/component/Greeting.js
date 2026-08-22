

function Welcome(props) {
    const {user} = props
    const {name,lastname} = user

    return (
        <div className= {`welcome-container ${window ? "pc" : "phone"}`}>
            <div className="welcome-card">

                <div className="welcome-icon">
                    ✓
                </div>

                <span className="welcome-small">
                    ¡Registro completado!
                </span>

                <h1>
                    <span>{name + " " + lastname}</span>
                </h1>

                <p>
                    Gracias por asegurar tu cupo en este evento 
                    donde serás grandemente bendecido.
                </p>

                <div className="welcome-message">
                    <span>✨</span>
                    <p>
                        Ven con un corazón dispuesto para recibir lo 
                        que Dios tiene para ti. <strong>#unidos #renuevosdealabanza #revival</strong>
                    </p>
                </div>

                {/*  
                <button
                    className="welcome-button"
                    onClick={() => window.location.reload()}
                >
                    Continuar
                </button>
                */}
                

            </div>
        </div>
    );
}

export default Welcome;