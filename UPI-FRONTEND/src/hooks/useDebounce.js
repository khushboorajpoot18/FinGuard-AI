import { useState, useEffect } from "react";

// Delays updating a value until the user stops typing for `delay` ms.
// Used for the search inputs so we don't hit the API on every keystroke.
const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
