/**
 * Utility function to combine class names cleanly
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Format date or time string helper
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

const spotlightFrames = new WeakMap();

/**
 * Pointer handler for elements using the `.spotlight` class.
 * Batched to one style write per animation frame so fast mouse moves never cause extra work.
 */
export function trackSpotlight(event) {
  const target = event.currentTarget;
  const { clientX, clientY } = event;
  if (spotlightFrames.has(target)) cancelAnimationFrame(spotlightFrames.get(target));
  spotlightFrames.set(
    target,
    requestAnimationFrame(() => {
      spotlightFrames.delete(target);
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${clientX - rect.left}px`);
      target.style.setProperty('--my', `${clientY - rect.top}px`);
    })
  );
}
