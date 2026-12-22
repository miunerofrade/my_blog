import RainCloud from "./rain-cloud";

export default function PageIntro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="cupertino-section page-intro">
      <div>
        <h1>{title}<span className="cupertino-period">.</span></h1>
        <p>{subtitle}</p>
      </div>
      <div className="page-cloud" aria-hidden="true">
        <RainCloud />
        miu + nero + frade
      </div>
    </header>
  );
}
