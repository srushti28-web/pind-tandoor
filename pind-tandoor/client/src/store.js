import { useEffect, useState } from "react";
import { api, } from "./api";

export function useApi(url) {
  const [state, set] = useState({});
  useEffect(() => {
    let live = true;
    set({});
    api(url).then((data) => live && set({ url, data }), (e) => live && set({ url, error: e.message }));
    return () => { live = false; };
  }, [url]);
  return state.url === url ? state : {};
}

 

