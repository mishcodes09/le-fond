export function CustomerCareCard() {
  return (
    <article className="care-system" aria-labelledby="care-title">
      <div className="care-intro"><div>
        <h2 id="care-title">Better systems. Human judgement.</h2>
        <p>Automate routine tasks. Keep important conversations with your team.</p>
      </div></div>
      <div className="care-paths">
        <section className="care-path"><h3>Routine tasks</h3><p>Answer common questions and collect useful details.</p></section>
        <section className="care-path"><h3>Human decisions</h3><p>Your team handles advice, quotes and decisions.</p></section>
      </div>
    </article>
  );
}
