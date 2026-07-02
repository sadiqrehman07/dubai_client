/** Simulates a quote submission — works out of the box with no backend. */
export function submitQuote(formData) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, data: formData }), 900);
  });
}
