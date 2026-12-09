// Deliberate release gate until the verified publication pipeline is implemented.
console.error('Production release blocked: fixture-only foundation; no verified publication pipeline.');
process.exitCode = 1;
