// Web Worker for background tasks
self.onmessage = function(event) {
  const data = event.data;
  // Process data in background
  self.postMessage({ result: data });
};
