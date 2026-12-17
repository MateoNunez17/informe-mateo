function InformeCliente() {
  return (
    <div className="informe-clientes">
      <table>
        <caption>Clientes del mes</caption>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Ciudad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ana</td>
            <td>28</td>
            <td>Madrid</td>
          </tr>
          <tr>
            <td>Carlos</td>
            <td>34</td>
            <td>Valencia</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3">Total: 2 registros</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default InformeCliente;