import './App.css';
import Informe from './components/Informe';
import InformeCliente from './components/InformeCliente';

function App() {
  return (
    <>
      <h1>Informe de Ventas</h1>

      <div className="contenedor-informes">
        <Informe />
        <InformeCliente />
      </div>
    </>
  );
}

export default App;