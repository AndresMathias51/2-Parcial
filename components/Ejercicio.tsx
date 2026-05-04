import Image from "next/image";
import "@/components/Ejercicio.css"

type parametros = {
    nombre: string,
    imagen: string
}
    
const Ejercicio = ({nombre, imagen}: parametros) => {
const flecha = "flecha.svg"
    return (
    <div className="ejercicioContainer">
        <Image src={imagen} alt="imagen ejercicio" width={67} height={67}/>
        <div className="infoContainer">
            <h2 className="nombreEjercicio">{nombre}</h2>
            <p className="repeticiones">3 séries x 12 repetições</p>
        </div>
        <div className="flechaContainer">
            <Image src={flecha} alt="flecha" width={40} height={40}/>
        </div>
    </div>
  )
}

export default Ejercicio