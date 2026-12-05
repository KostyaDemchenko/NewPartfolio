import React, { useLayoutEffect, useState } from "react";
import ReactDOM from "react-dom";

/**
 * ModalPortal: создаёт <div> в document.body и рендерит `children` в него
 * (модалка поверх всего). Дети рендерятся только после того, как контейнер
 * попал в документ: иначе их layout-эффекты (например, ASCII reveal, который
 * меряет элементы) срабатывают на ещё не вставленных в страницу узлах.
 */

const ModalPortal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const element = document.createElement("div");
    document.body.appendChild(element);
    setContainer(element);
    return () => {
      document.body.removeChild(element);
    };
  }, []);

  if (!container) return null;
  return ReactDOM.createPortal(children, container);
};

export default ModalPortal;
