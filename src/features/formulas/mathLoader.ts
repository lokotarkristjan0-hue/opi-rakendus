// Laeb valemite joonistaja vajaduse korral ja ütleb, kui see on valmis.
import { useEffect, useState } from "react";

type Engine = typeof import("./mathEngine");
let engine: Engine | null = null;
let loading: Promise<Engine> | null = null;

function load(): Promise<Engine> {
  loading ??= import("./mathEngine").then(
    (m) => (engine = m),
    (e) => {
      loading = null; // järgmine valem proovib uuesti
      throw e;
    },
  );
  return loading;
}

export function useMathEngine(): { engine: Engine | null; failed: boolean } {
  const [state, setState] = useState({ engine, failed: false });
  useEffect(() => {
    if (state.engine) return;
    let alive = true;
    load().then(
      (m) => alive && setState({ engine: m, failed: false }),
      () => alive && setState({ engine: null, failed: true }),
    );
    return () => {
      alive = false;
    };
  }, [state.engine]);
  return state;
}
