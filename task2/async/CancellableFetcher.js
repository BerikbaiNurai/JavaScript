export class CancellableFetcher {
  constructor() {
    this.abortControllers = new Map();
  }

  createAbortSignal(id) {
    const controller = new AbortController();
    this.abortControllers.set(id, controller);
    return controller.signal;
  }

  cancel(id) {
    const controller = this.abortControllers.get(id);
    if (controller) {
      controller.abort();
      this.abortControllers.delete(id);
    }
  }

  cancelAll() {
    this.abortControllers.forEach(c => c.abort());
    this.abortControllers.clear();
  }

  async fetch(url, options = {}) {
    const id = options.id || Math.random().toString(36);

    const signal = this.createAbortSignal(id);

    try {
      const response = await fetch(url, {
        ...options,
        signal,
      });

      this.abortControllers.delete(id);
      return response.json();
    } catch (error) {
      this.abortControllers.delete(id);

      if (error.name === "AbortError") {
        throw new Error(`Request ${id} cancelled`);
      }

      throw error;
    }
  }
}