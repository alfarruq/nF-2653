
import './App.css'

function App() {


  let ism = 'Ali'

  let vaqt = new Date()

  function Nol(son) {

    return son < 10 ? '0' + son : son

  }

  let raqam = (Math.random() * 100).toFixed()

  let soat = vaqt.getHours()


  return (
    <>

      <div className={soat > 7 || soat < 19 ? 'white' : ' '}>
        <h2>Hello my name is: {ism} </h2>
        <h3>This is the day: {Nol(vaqt.getDate())}.{Nol(vaqt.getMonth() + 1)}.{vaqt.getFullYear()}</h3>
        <h3>A random number from 0 to 100:</h3>


        <h1>  {raqam}  </h1>
      </div>

    </>
  )
}

export default App
