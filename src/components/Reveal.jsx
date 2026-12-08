import useInView from "../hooks/useInView";

// Gentle, long movements so sections glide into place as you scroll
const hidden = {
  up: "translate-y-8",
  left: "-translate-x-10",
  right: "translate-x-10",
  zoom: "scale-95",
};

function Reveal({ children, variant = "up", delay = 0, className = "" }) {
  const [ref, seen] = useInView();

  return (
    <div
      ref={ref}
      data-reveal
      style={{ transitionDelay: delay + "ms" }}
      className={
        "transition duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] " +
        (seen
          ? "translate-x-0 translate-y-0 scale-100 opacity-100 "
          : "opacity-0 " + hidden[variant] + " ") +
        className
      }
    >
      {children}
    </div>
  );
}

export default Reveal;
