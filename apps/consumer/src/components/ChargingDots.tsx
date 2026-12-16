// The full stop of "Power that keeps going." becomes three dots that light in
// turn (1, 2, 3, 2, 1...), like a charge indicator. The dots are decorative; a
// plain "." is kept for screen readers and for the page title.
export default function ChargingDots() {
  return (
    <>
      <span className="sr-only">.</span>
      <span className="charge-dots" aria-hidden="true">
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </>
  );
}
