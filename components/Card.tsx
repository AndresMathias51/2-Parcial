import InfoCard from "@/components/InfoCard"
import Ejercicio from "@/components/Ejercicio"

const Card = () => {
  return (
    <div>
        <InfoCard/>
        <Ejercicio nombre="Puxada frontal"/>
        <Ejercicio nombre="Remada curvada"/>
        <Ejercicio nombre="Remada unilateral"/>
        <Ejercicio nombre="Levantamento terra"/>
    </div>
  )
}

export default Card