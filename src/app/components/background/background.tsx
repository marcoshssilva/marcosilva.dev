export default function Background() {
  return (
    <div className="article-background" aria-hidden="true">
      <div className="article-background-sticky">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/headers/Laptop.png"
          className="block absolute bottom-0 left-0 h-auto md:w-[70%]"
          alt=""
          loading="lazy"
          decoding="async"
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/headers/me.png"
          className="absolute bottom-0 right-0 h-auto w-[130vh] sm:w-[80vw] sm:translate-x-[8rem] md:w-[60vw] 2xl:w-[40vw] translate-x-[150px] md:translate-x-0"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
