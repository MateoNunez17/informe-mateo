import { ventas } from '../data/ventas';

function Informe() {
  return (
    <div className="informe-ventas">
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>PRODUCTO</th>
            <th>CATEGORIA</th>
            <th>IMPORTE</th>
          </tr>
        </thead>
        <tbody>
          {ventas.map((venta) => (
            <tr key={venta.id}>
              <td>{venta.id}</td>
              <td>{venta.producto}</td>
              <td>{venta.categoria}</td>
              <td>{venta.precio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Informe;