export function mountExecute(root) {
  root.innerHTML = `
    <section class="placeholder-view">
      <div>
        <h1>Execute</h1>
        <p>
          Live operations (trip table, focus map, modify stops, Company Trips
          import, clear PER-* trips) ship after the RR poller / bridge step.
        </p>
      </div>
    </section>
  `;
  return () => {
    root.innerHTML = "";
  };
}
