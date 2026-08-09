import { useEffect, useState } from "react";

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setVisible(window.scrollY > 300);
    });
  }, []);

  return visible ? (
    <button
      className="scroll-top"
      onClick={() =>
        window.scrollTo({
          top: 0,

          behavior: "smooth",
        })
      }
    >
      ⬆
    </button>
  ) : null;
}
