type parametros = {
    nombre: string
}

const Ejercicio = ({nombre}: parametros) => {
  return (
    <div>
        <div>
            <h2>{nombre}</h2>
            <p>3 séries x 12 repetiçõess</p>
        </div>
    </div>
  )
}

export default Ejercicio