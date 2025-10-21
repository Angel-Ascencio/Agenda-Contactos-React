// Definimos el Reducer de Contactos como una arrow fuction que recibe solo dos parametros que son:
//     un state y un action
export const ContactosRedicer = (state, action) => {
  // Todo action tiene un tipo, para lo cual agregamos un switch-case para determinar que tipo es
  switch (action.type) {
    case "add":
      return [...state, action.payload];
    case "delete":
      return state.filter((actual) => actual.id !== action.payload);
    case "update":
      return state.map((contacto) =>
        contacto.id === action.payload.id ? action.payload : contacto
      );
    default:
      return state;
  }
};
