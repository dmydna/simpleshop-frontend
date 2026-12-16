import { notifyTokenExpired } from "./session.js";

// 1. Mapa declarativo de códigos de error -> acción sobre la URL
export const ERROR_HANDLERS = {

  // Emite un customEvent
  TOKEN_EXPIRED: (error, context) => {
    notifyTokenExpired({
      code: error?.code,
      endpoint: context?.endpoint,
    });
    throw error;
  },
};


// 2. Wrapper que intercepta errores según error?.code y re-lanza el error
export async function exceptionHandler(requestFn, context={}) {

  try {
    return await requestFn();
  } catch (error) {
    console.log(error.code)
    const code = error?.code;
    const handler = code ? ERROR_HANDLERS[code] : undefined;

    if (typeof handler === 'function') {
      return handler(error, context);
    }

    // Re-lanzamos para no ocultar el fallo a quien llamó a `api.<método>()`
    throw error;
  }
}