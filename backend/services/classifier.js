/**
 * AI classification stub.
 * In production, replace with a real vision model call (e.g. OpenAI GPT-4o).
 */
async function classify(_imagePath) {
  // Simulate async latency
  await new Promise((resolve) => setTimeout(resolve, 80));

  return {
    type: "jacket",
    damage: "tear",
    material: "cotton",
    complexity: "medium",
  };
}

module.exports = { classify };
