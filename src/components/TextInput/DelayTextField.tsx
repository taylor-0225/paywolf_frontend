import React, { useEffect, useState } from "react";

interface Props {
  id: string;
  value: string;
  onChange: (text: string) => void;
  delay: number;
  placeholder?: string;
  className: string;
}

function DelayTextField({ id, value, onChange, delay, placeholder, className }: Props) {
  const [query, setQuery] = useState(value);

  useEffect(() => {
    const timeOutId = setTimeout(
      () => query != value && onChange(query),
      delay
    );
    return () => clearTimeout(timeOutId);
  }, [query]);

  return (
    <input
      id={id}
      value={query}
      placeholder={placeholder}
      className={className}
      onChange={(event) => setQuery(event.target.value)}
    />
  );
}

export default DelayTextField;
