import Image from "next/image";

type parametros = {
    nombre: string,
    imagen: string
}
    
const Ejercicio = ({nombre, imagen}: parametros) => {
const flecha = "flecha.svg"
    return (
    <div>
        <Image src={imagen} alt="imagen ejercicio" width={67} height={67}/>
        <div>
            <h2>{nombre}</h2>
            <p>3 séries x 12 repetiçõess</p>
        </div>
        <div>
            <Image src={flecha} alt="flecha" width={9} height={16.5}/>
        </div>
    </div>
  )
}

export default Ejercicio