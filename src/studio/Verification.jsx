import { useEffect, useRef, useState } from "react";

let loader;
function loadWidget() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loader)
    loader = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () =>
        window.turnstile
          ? resolve(window.turnstile)
          : reject(new Error("Verification unavailable"));
      script.onerror = reject;
      document.head.append(script);
    }).catch((error) => {
      loader = undefined;
      throw error;
    });
  return loader;
}

export function Verification({ onToken, siteKey }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  const [retry, refresh] = useState(0);
  useEffect(() => {
    let canceled = false,
      widget;
    function fail() {
      if (!canceled) {
        onToken("");
        setFailed(true);
      }
    }
    loadWidget()
      .then((api) => {
        if (canceled) return;
        widget = api.render(ref.current, {
          sitekey: siteKey,
          theme: "light",
          size: ref.current.clientWidth < 310 ? "compact" : "flexible",
          callback: (token) => {
            if (!canceled) {
              onToken(token);
              setFailed(false);
            }
          },
          "expired-callback": fail,
          "error-callback": fail,
        });
      })
      .catch(fail);
    return () => {
      canceled = true;
      if (widget != null) window.turnstile?.remove(widget);
    };
  }, [onToken, retry, siteKey]);
  return (
    <div className="verify">
      <div ref={ref} />
      {failed && (
        <p role="alert">
          Verification couldn’t finish.{" "}
          <button
            type="button"
            className="direct"
            onClick={() => {
              setFailed(false);
              refresh((n) => n + 1);
            }}
          >
            Try again
          </button>
        </p>
      )}
    </div>
  );
}
