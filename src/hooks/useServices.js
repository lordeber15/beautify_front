import { useEffect, useState } from "react";
import { getServices } from "../request/services";

//* servicios ordenados como en el muestrario
const useServices = () => {
  const [state, setState] = useState({ services: [], loading: true });

  useEffect(() => {
    let current = true;
    getServices().then((res) => {
      if (!current) return;
      const services = [...(res?.data || [])].sort((a, b) => a.id - b.id);
      setState({ services, loading: false });
    });
    return () => {
      current = false;
    };
  }, []);

  return state;
};

export default useServices;
