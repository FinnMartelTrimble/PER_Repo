export function mountExecute(root) {
  root.innerHTML = `
    <section class="placeholder-view">
      <div>
        <h1>Execute</h1>
        <p>
          Full Execute UI (trip table, focus, modify, import, clear) is the next
          slice. The RR→TM poller/bridge is already running: use
          <strong>Refresh now</strong> and the header chip for poll health.
          Trip status will come from Route Reporter only (not TM).
        </p>
      </div>
    </section>
  `;
  return () => {
    root.innerHTML = "";
  };
}
