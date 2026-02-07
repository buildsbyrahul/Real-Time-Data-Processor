import { logger } from '../config/logger.js';

export class AsyncQueue {
  constructor() {
    this.queue = [];
    this.processing = false;
  }

  enqueue(task) {
    this.queue.push(task);
    this.process();
  }

  async process() {
    if (this.processing) {
      return;
    }
    this.processing = true;

    while (this.queue.length > 0) {
      const task = this.queue.shift();
      try {
        await task();
      } catch (error) {
        logger.error(`Async queue error: ${error.message}`);
      }
    }

    this.processing = false;
  }
}
