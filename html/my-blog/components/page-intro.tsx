export default function PageIntro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="cupertino-section page-intro">
      <div>
        <h1>{title}<span className="cupertino-period">.</span></h1>
        <p>{subtitle}</p>
      </div>
      <div className="page-cloud" aria-hidden="true">
        <svg viewBox="0 0 200 132" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="137" cy="40" r="28" fill="var(--cupertino-tint)" stroke="none"/>
          <path fill="var(--cupertino-background)" d="M28 76Q14 54 44 46Q43 21 71 24Q95 -6 119 28Q153 19 153 47Q193 62 165 77Q98 82 28 76Z"/>
          <path d="M75 51l-1 5m36-5-1 5m-24 10q6-6 13 0M48 92l-6 11m29-13-10 22m35-18-5 10m31-15-12 28m35-23-5 12"/>
        </svg>
        miu + nero + frade
      </div>
    </header>
  );
}
