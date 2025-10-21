import React, { useEffect, useReducer, useState } from "react";
import TablaContactos from "./TablaContactos";
import Formulario from "./Formulario";
import { ContactosRedicer } from "../reducers/ContactosReducer";

// Datos de prueba
/* const contactos = [
  {
    id: "c1",
    nombre: "Raúl",
    numero: "477830625",
  },
  {
    id: "c2",
    nombre: "Gerardo",
    numero: "477892340",
  },
  {
    id: "c3",
    nombre: "Sandra",
    numero: "473631286",
  },
];
*/

//Definir la funcion para inicializar el localstorage
const init = () => {
  //Definir el localstorage
  const contactos = localStorage.getItem("contactos");
  return contactos ? JSON.parse(contactos) : [];
};

const Contactos = () => {
  // Creamos el reducer pasandole el ContactosReducer y un inicial state.
  const [state, dispatch] = useReducer(ContactosRedicer, [], init);

  const [formView, setFormView] = useState(false);

  // Estado para contacto en edición
  const [contactoEditar, setContactoEditar] = useState(null);

  useEffect(() => {
    localStorage.setItem("contactos", JSON.stringify(state));
  }, [state]);

  // Metodo para abrir formulario y editar contacto
  const handleEditar = (contacto) => {
    setContactoEditar(contacto);
    setFormView(true); // forzar abrir el formulario
  };

  return (
    <div className="container mt-3">
      <button
        onClick={() => {
          setFormView(!formView);
          setContactoEditar(null);
        }}
        className="btn btn-success"
      >
        {!formView ? "+ Agregar Contacto" : "- Cerrar Formulario"}
      </button>

      {formView && (
        <Formulario
          dispatch={dispatch}
          contactoEditar={contactoEditar}
          setContactoEditar={setContactoEditar}
        />
      )}

      <br />
      <br />
      <div
        style={{
          maxHeight: "400px",
          overflowY: "auto",
          overflowX: "auto",
          border: "1px solid #ddd",
          borderRadius: "5px",
          padding: "0.5rem",
        }}
      >
        <TablaContactos
          contactos={state}
          dispatch={dispatch}
          setContactoEditar={handleEditar}
        />
      </div>
    </div>
  );
};

export default Contactos;
