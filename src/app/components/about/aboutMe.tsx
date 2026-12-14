export default function AboutMe() {
  return (
    <section
      id="about-me"
      className="mx-auto flex w-full max-w-7xl flex-col
      items-start
       py-12
       px-4
       sm:px-12
       sm:py-20
       lg:py-12
       lg:gap-0"
    >
      <p
        className="bg-linear-to-r
        from-indigo-500 via-indigo-400 to-violet-300
        bg-clip-text text-transparent
        text-sm font-semibold uppercase tracking-widest"
      >
        GET TO KNOW ME
      </p>
      <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tighter lg:text-6xl">
        About me.
      </h2>
    </section>
  );
}
