export const SESSION_EVENTS = {
  TOKEN_EXPIRED: 'session:token-expired',
};


const sessionBus = new EventTarget();

// Estado vivo consultable en cualquier momento (estilo getter siempre fresco)
class SessionState {
  #hasActiveSession = false;
  #lastExpiredAt = null;

  get hasActiveSession() {
    return this.#hasActiveSession;
  }

  set hasActiveSession(value) {
    this.#hasActiveSession = Boolean(value);
  }

  get lastExpiredAt() {
    return this.#lastExpiredAt;
  }

  markTokenExpired(timestamp = Date.now()) {
    this.#hasActiveSession = false;
    this.#lastExpiredAt = timestamp;
    return timestamp;
  }
}

const sessionState = new SessionState();

export function notifyTokenExpired(detail = {}) {
  const timestamp = sessionState.markTokenExpired();
  sessionBus.dispatchEvent(
    new CustomEvent(SESSION_EVENTS.TOKEN_EXPIRED, {
      detail: {
        ...detail,
        timestamp,
      },
    })
  );
}
export function onTokenExpired(listener) {
  sessionBus.addEventListener(SESSION_EVENTS.TOKEN_EXPIRED, listener);
  return () => sessionBus.removeEventListener(SESSION_EVENTS.TOKEN_EXPIRED, listener);
}

// Opcional: exponer en window si necesitás inspeccionarlo o leerlo como propiedad viva
if (typeof window !== 'undefined') {
  window.appSessionState = sessionState;
  window.notifyTokenExpired = notifyTokenExpired;
}

export { sessionState };