import React, { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";

const Formulario = ({ dispatch, contactoEditar, setContactoEditar }) => {
  //Agregamos un state
  const [data, setData] = useState({
    nombre: "",
    numero: "",
    sexo: "",
    cumple: "",
    imagen: "",
  });

  //Desestructuramos el state
  const { nombre, numero, sexo, cumple, imagen } = data;

  // Llenar automaticamente el formulario si hay contacto a editar
  useEffect(() => {
    if (contactoEditar) {
      setData(contactoEditar);
    }
  }, [contactoEditar]);

  //Metodo para manejar los eventos change
  const hadleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  //Definimos el accion para add
  const actionAdd = {
    type: "add",
    payload: {
      id: uuid(),
      nombre,
      numero,
      sexo,
      cumple,
      imagen,
    },
  };

  // Acción para actualizar contacto
  const actionUpdate = {
    type: "update",
    payload: data,
  };

  //Metodo para el boton agregar
  const handleAdd = () => {
    if (!nombre.trim() || !numero.trim()) {
      alert("Por favor completa el nombre y número.");
      return;
    }
    if (isNaN(numero)) {
      alert("El número debe contener solo dígitos.");
      return;
    }

    dispatch(actionAdd);
    //Limpiar campos despues de agregar
    setData({
      nombre: "",
      numero: "",
      sexo: "",
      cumple: "",
      imagen: "",
    });
  };

  // Función para actualizar contacto
  const handleUpdate = () => {
    if (!nombre.trim() || !numero.trim()) {
      alert("Por favor completa el nombre y número.");
      return;
    }
    if (isNaN(numero)) {
      alert("El número debe contener solo dígitos.");
      return;
    }

    dispatch(actionUpdate);

    setContactoEditar(null); // Salir del modo edicion

    // Limpiar campos despues de actualizar
    setData({
      nombre: "",
      numero: "",
      sexo: "",
      cumple: "",
      imagen: "",
    });
  };

  return (
    <>
      <div className="container">
        <label className="mx-1 d-grid gap-2">
          Nombre:{" "}
          <input
            onChange={hadleChange}
            name="nombre"
            value={nombre}
            type="text"
            className="form-control"
            autoComplete="off"
          />
        </label>

        <label className="mx-1 d-grid gap-2">
          Número:{" "}
          <input
            onChange={hadleChange}
            name="numero"
            value={numero}
            type="text"
            className="form-control"
            autoComplete="off"
          />
        </label>

        <label className="mx-1 d-grid gap-2">
          Sexo:{" "}
          <select
            onChange={hadleChange}
            name="sexo"
            value={data.sexo}
            className="form-select"
          >
            <option value="">Selecciona</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
          </select>
        </label>

        <label className="mx-1 d-grid gap-2">
          Cumpleaños:{" "}
          <input
            onChange={hadleChange}
            name="cumple"
            value={data.cumple}
            type="date"
            className="form-control"
          />
        </label>

        <label className="mx-1 d-grid gap-2">
          Imagen (URL):{" "}
          <input
            onChange={hadleChange}
            name="imagen"
            value={data.imagen}
            type="text"
            className="form-control"
            placeholder="https://..."
          />
        </label>

        <div className="mx-1 d-grid gap-2">
          <button
            onClick={contactoEditar ? handleUpdate : handleAdd}
            className="btn btn-info mt-2"
          >
            {contactoEditar ? "Actualizar" : "Agregar"}
          </button>
        </div>
      </div>
    </>
  );
};

export default Formulario;
