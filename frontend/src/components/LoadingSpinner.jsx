export default function LoadingSpinner({ label = 'Loading ShopSphere...', fullPage = false }) {
  return (
    <div
      className={`loading-state ${fullPage ? 'loading-state--full' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="spinner" aria-hidden="true" />
      <p className="loading-state__label">{label}</p>
    </div>
  );
}
