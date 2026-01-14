import Saludo from "./assets/componentes/saludo"


const App = () => {
  console.log('hola mundo soy juan')
  const a = 5
  let b = 10
  const fecha = new Date ()
  console.log('la suma de a + b es:' , a + b)
  console.log('fecha actual:' , fecha.toDateString())
  return (
    <>
      
   <Saludo nombre="Juan" />
   <Saludo nombre="elena" />
   <Saludo nombre="liz"/>
    </>
  )
}

export default App
