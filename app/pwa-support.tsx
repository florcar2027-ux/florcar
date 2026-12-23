"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const dismissedKey = "florcar-install-notice-dismissed";
const dismissedEvent = "florcar-install-notice-dismissed-change";
let dismissedInThisPage = false;

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

function subscribeToNothing() {
  return () => {};
}

function subscribeToNetwork(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getStandaloneSnapshot() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function subscribeToStandalone(onChange: () => void) {
  const displayMode = window.matchMedia("(display-mode: standalone)");
  displayMode.addEventListener("change", onChange);
  window.addEventListener("appinstalled", onChange);
  return () => {
    displayMode.removeEventListener("change", onChange);
    window.removeEventListener("appinstalled", onChange);
  };
}

function getIosSafariSnapshot() {
  const userAgent = navigator.userAgent.toLowerCase();
  const isIosDevice =
    /iphone|ipad|ipod/.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari =
    /safari/.test(userAgent) && !/crios|fxios|edgios|opios/.test(userAgent);
  return isIosDevice && isSafari;
}

function subscribeToDismissal(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(dismissedEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(dismissedEvent, onChange);
  };
}

function getDismissedSnapshot() {
  try {
    return (
      dismissedInThisPage || localStorage.getItem(dismissedKey) === "true"
    );
  } catch {
    return dismissedInThisPage;
  }
}

export default function PwaSupport() {
  const [installPrompt, setInstallPrompt] =
    useState<InstallPromptEvent | null>(null);
  const isOnline = useSyncExternalStore(
    subscribeToNetwork,
    getOnlineSnapshot,
    () => true,
  );
  const isInstalled = useSyncExternalStore(
    subscribeToStandalone,
    getStandaloneSnapshot,
    () => false,
  );
  const showIosInstructions = useSyncExternalStore(
    subscribeToNothing,
    getIosSafariSnapshot,
    () => false,
  );
  const isDismissed = useSyncExternalStore(
    subscribeToDismissal,
    getDismissedSnapshot,
    () => false,
  );

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleOfflineNavigation = (event: MouseEvent) => {
      if (
        navigator.onLine ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || (link.target && link.target !== "_self")) return;

      const destination = new URL(link.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname
      ) {
        return;
      }

      event.preventDefault();
      window.location.assign(destination.href);
    };

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt,
    );
    window.addEventListener("click", handleOfflineNavigation, true);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .catch((error: unknown) => {
          console.error("No se pudo registrar el service worker.", error);
        });
    }

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("click", handleOfflineNavigation, true);
    };
  }, []);

  function dismissInstallNotice() {
    dismissedInThisPage = true;
    try {
      localStorage.setItem(dismissedKey, "true");
    } catch (error) {
      console.warn("No se pudo guardar la preferencia de instalación.", error);
    }
    window.dispatchEvent(new Event(dismissedEvent));
  }

  async function installApp() {
    if (!installPrompt) return;

    try {
      await installPrompt.prompt();
      await installPrompt.userChoice;
      dismissInstallNotice();
    } catch (error) {
      console.error("No se pudo abrir el instalador de Florcar.", error);
    } finally {
      setInstallPrompt(null);
    }
  }

  const canInstall =
    !isInstalled && !isDismissed && (installPrompt || showIosInstructions);

  if (isOnline && !canInstall) return null;

  return (
    <aside className="pwa-notices">
      {!isOnline && (
        <p className="pwa-offline-notice" role="status">
          Sin conexión. Puedes consultar páginas guardadas; las cotizaciones y
          los enlaces externos requieren Internet.
        </p>
      )}
      {canInstall && (
        <div className="pwa-install-notice">
          <p>
            {installPrompt
              ? "Instala Florcar en tu dispositivo para acceder más rápido."
              : "Para instalar: en Safari, toca Compartir y luego “Añadir a pantalla de inicio”."}
          </p>
          {installPrompt ? (
            <button className="button button-red" onClick={installApp} type="button">
              Instalar app
            </button>
          ) : (
            <button
              className="pwa-dismiss"
              onClick={dismissInstallNotice}
              type="button"
            >
              Entendido
            </button>
          )}
          {installPrompt && (
            <button
              aria-label="Cerrar aviso de instalación"
              className="pwa-dismiss"
              onClick={dismissInstallNotice}
              type="button"
            >
              Cerrar
            </button>
          )}
        </div>
      )}
    </aside>
  );
}
