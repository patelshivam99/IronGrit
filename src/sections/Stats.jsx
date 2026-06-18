import { useEffect, useRef } from "react";
import { useInView, motion, animate } from "framer-motion";

function Counter({ from = 0, to, duration = 2.0, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const node = ref.current;
      const controls = animate(from, to, {
        duration,
        ease: [0.16, 1, 0.3, 1], // Expo ease out curve
        onUpdate(value) {
          node.textContent = value.toFixed(decimals);
        },
      });
      return () => controls.stop();
    }
  }, [inView, from, to, duration, decimals]);

  return <span ref={ref}>{from}</span>;
}

export default function Stats() {
  const statsList = [
    {
      value: 1000,
      suffix: "+",
      label: "Active Members",
      desc: "Achieving goals daily",
    },
    {
      value: 500,
      suffix: "+",
      label: "Transformations",
      desc: "Proven track record",
    },
    {
      value: 5,
      suffix: "+",
      label: "Years Experience",
      desc: "Premium service in India",
    },
    {
      value: 4.9,
      suffix: " ★",
      label: "Google Rating",
      desc: "Across 400+ reviews",
      decimals: 1,
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-surface border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statsList.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-center space-y-2"
            >
              <p className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-accent tracking-wide uppercase leading-none">
                <Counter to={stat.value} decimals={stat.decimals || 0} />
                <span>{stat.suffix}</span>
              </p>
              <h3 className="text-sm md:text-base font-sans font-bold text-white tracking-widest uppercase">
                {stat.label}
              </h3>
              <p className="text-xs font-sans text-muted leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
