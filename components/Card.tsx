import InfoCard from "@/components/InfoCard"
import Ejercicio from "@/components/Ejercicio"
import "@/components/Card.css"

const Card = () => {
  return (
    <div className="cardContainer">
        <InfoCard/>
        <Ejercicio nombre="Puxada frontal" imagen="imagePuxadaFrontal.svg"/>
        <Ejercicio nombre="Remada curvada" imagen="imageRemadaCurvada.svg"/>
        <Ejercicio nombre="Remada unilateral" imagen="imageRemadaUnilateral.svg"/>
        <Ejercicio nombre="Levantamento terra" imagen="imageLevantamentoTerra.svg"/>
    </div>
  )
}

export default Card