export function mountReview(root) {
  root.innerHTML = `
    <section class="placeholder-view">
      <div>
        <h1>Review</h1>
        <p>
          Historical RR search, map/table analysis, and lazy gpspings routes
          come after Execute.
        </p>
      </div>
    </section>
  `;
  return () => {
    root.innerHTML = "";
  };
}
