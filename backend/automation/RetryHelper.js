export class RetryHelper {
  static async withRetry(fn, options = {}) {
    const {
      maxRetries = 3,
      delay = 1000,
      onRetry = () => {}
    } = options;

    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        
        if (attempt < maxRetries) {
          onRetry(attempt, error);
          await this.sleep(delay * attempt);
        }
      }
    }
    
    throw lastError;
  }

  static sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
