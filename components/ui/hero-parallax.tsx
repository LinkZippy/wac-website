"use client";

import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "motion/react";

export type ParallaxItem = {
  title: string;
  link?: string;
  thumbnail?: string;
};

export const HeroParallax = ({
  products,
  header,
}: {
  products: ParallaxItem[];
  /** Replaces the stock demo header with page-specific content. */
  header?: React.ReactNode;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 500]),
    springConfig
  );

  // Top padding is left to the header so the hero can sit tight under the
  // navbar; the stock component used py-40 on both edges.
  //
  // Height is min-h rather than a fixed h so the box can grow on short
  // viewports, and the bottom padding covers the +500px translateY the rows
  // settle at — transforms don't contribute to layout, so without that reserve
  // the last row spills past the container and the next section overlaps it.
  return (
    <div
      ref={ref}
      className="relative flex min-h-[300vh] flex-col self-auto overflow-hidden pb-[36rem] antialiased [perspective:1000px] [transform-style:preserve-3d]"
    >
      {header ?? <Header />}

      <motion.div style={{ rotateX, rotateZ, translateY, opacity }}>
        <motion.div className="mb-20 flex flex-row-reverse space-x-20 space-x-reverse">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="mb-20 flex flex-row space-x-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-20 space-x-reverse">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="relative left-0 top-0 mx-auto w-full max-w-7xl px-4 py-20 md:py-40">
      <h1 className="text-2xl font-bold md:text-7xl">
        The Ultimate <br /> development studio
      </h1>
      <p className="mt-8 max-w-2xl text-base md:text-xl">
        We build beautiful products with the latest technologies and frameworks.
      </p>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: ParallaxItem;
  translate: MotionValue<number>;
}) => {
  const [failed, setFailed] = React.useState(false);
  const showImage = Boolean(product.thumbnail) && !failed;

  const media = showImage ? (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={product.thumbnail}
      height="600"
      width="600"
      className="absolute inset-0 h-full w-full object-cover object-center"
      alt={product.title}
      onError={() => setFailed(true)}
    />
  ) : (
    /* Slot is empty (or the file isn't there yet) — show a labeled tile
       instead of a broken image. */
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#7FCCD4] bg-[linear-gradient(135deg,#E8FBF3_0%,#EAF7F9_100%)]">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1DB87E]">
        {product.title}
      </span>
      <span className="text-xs text-[#7A9B97]">Photo coming soon</span>
    </div>
  );

  return (
    <motion.div
      style={{ x: translate }}
      whileHover={{ y: -20 }}
      key={product.title}
      className="group/product relative h-96 w-[30rem] shrink-0 overflow-hidden rounded-2xl"
    >
      {product.link ? (
        <a href={product.link} className="block group-hover/product:shadow-2xl">
          {media}
        </a>
      ) : (
        media
      )}

      <div className="pointer-events-none absolute inset-0 h-full w-full bg-[#1A2E2A] opacity-0 transition-opacity group-hover/product:opacity-70" />
      <h2 className="pointer-events-none absolute bottom-4 left-5 text-lg font-semibold tracking-tight text-white opacity-0 transition-opacity group-hover/product:opacity-100">
        {product.title}
      </h2>
    </motion.div>
  );
};

export default HeroParallax;
