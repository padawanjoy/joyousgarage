import { HeroHexBg } from "./hero-hexbg";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroHexBg />
      <div className="hero-content">
        <h1 id="hero-title" className="hero-mark">Joyous Garage</h1>
        <p className="hero-lead">
          Notes from a garage where code becomes craft.
          <br />
          만들고, 배우고, 기록합니다.
        </p>
      </div>
    </section>
  );
}
