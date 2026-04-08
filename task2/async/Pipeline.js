export class AsyncPipeline {
  constructor() {
    this.stages = [];
  }

  use(middleware) {
    this.stages.push(middleware);
    return this;
  }

  async execute(initialData, context = {}) {
    let data = initialData;
    let currentContext = context;

    for (const stage of this.stages) {
      const result = await stage(data, currentContext);

      if (result === null || result === undefined) {
        throw new Error("Pipeline stage returned invalid value");
      }

      if (Array.isArray(result)) {
        data = result[0];
        currentContext = { ...currentContext, ...result[1] };
      } else {
        data = result;
      }
    }

    return data;
  }
}

export function pipe(...functions) {
  return async initial =>
    functions.reduce(
      async (acc, fn) => fn(await acc),
      Promise.resolve(initial)
    );
}

export async function mapParallel(items, handler) {
  return Promise.all(items.map(handler));
}

export async function mapSequential(items, handler) {
  const results = [];
  for (const item of items) {
    results.push(await handler(item));
  }
  return results;
}

export async function filterParallel(items, predicate) {
  const results = await Promise.all(
    items.map(async item => ({
      item,
      match: await predicate(item),
    }))
  );

  return results.filter(r => r.match).map(r => r.item);
}

export async function reduceAsync(items, reducer, initialValue) {
  let acc = initialValue;

  for (const item of items) {
    acc = await reducer(acc, item);
  }

  return acc;
}

export class AsyncBatcher {
  constructor(handler, options = {}) {
    this.handler = handler;
    this.batchSize = options.batchSize || 5;
    this.maxWaitMs = options.maxWaitMs || 100;
    this.queue = [];
    this.timeoutId = null;
  }

  add(item) {
    return new Promise((resolve, reject) => {
      this.queue.push({ item, resolve, reject });

      if (this.queue.length >= this.batchSize) {
        this.flush();
      } else if (!this.timeoutId) {
        this.timeoutId = setTimeout(
          () => this.flush(),
          this.maxWaitMs
        );
      }
    });
  }

  async flush() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }

    if (!this.queue.length) return;

    const batch = [...this.queue];
    this.queue = [];

    try {
      const results = await this.handler(
        batch.map(b => b.item)
      );

      batch.forEach((b, i) => b.resolve(results[i]));
    } catch (err) {
      batch.forEach(b => b.reject(err));
    }
  }
}