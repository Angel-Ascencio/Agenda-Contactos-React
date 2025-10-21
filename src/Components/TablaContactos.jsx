import React from "react";

const TablaContactos = ({ contactos = [], dispatch, setContactoEditar }) => {
  //Metodo para el boton eliminar
  const handleDelete = (id) => {
    //Definir el action para delete
    const deleteAction = {
      type: "delete",
      payload: id,
    };
    dispatch(deleteAction);
  };

  //Función para calcular la edad
  const calcularEdad = (fecha) => {
    if (!fecha) return "";
    const hoy = new Date();
    const cumple = new Date(fecha);
    let edad = hoy.getFullYear() - cumple.getFullYear();
    const mes = hoy.getMonth() - cumple.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < cumple.getDate())) {
      edad--;
    }
    return edad;
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Número</th>
          <th>Sexo</th>
          <th>Cumpleaños</th>
          <th>Edad</th>
          <th>Imagen</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {contactos.map((contacto) => {
          const finalId = contacto.id.split("-");
          return (
            <tr key={contacto.id}>
              <th>{finalId[0]}</th>
              <td>{contacto.nombre}</td>
              <td>{contacto.numero}</td>
              <td>{contacto.sexo}</td>
              <td>{contacto.cumple}</td>
              <td>{calcularEdad(contacto.cumple)}</td>
              <td>
                {contacto.imagen ? (
                  <img
                    src={contacto.imagen}
                    alt="avatar"
                    width="50"
                    height="50"
                    style={{ borderRadius: "50%", objectFit: "cover" }}
                  />
                ) : (
                  "Sin imagen"
                )}
              </td>
              <td>
                <button
                  onClick={() => setContactoEditar(contacto)}
                  className="btn btn-warning btn-sm me-2"
                >
                  Modificar
                </button>
                <button
                  onClick={() => handleDelete(contacto.id)}
                  className="btn btn-danger"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default TablaContactos;
