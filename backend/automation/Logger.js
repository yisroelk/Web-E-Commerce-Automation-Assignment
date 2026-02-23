export class Logger {
  constructor(requestId) {
    this.requestId = requestId;
  }

  log(stepName, data = {}) {
    const logEntry = {
      requestId: this.requestId,
      timestamp: new Date().toISOString(),
      step: stepName,
      ...data
    };
    console.log(JSON.stringify(logEntry));
  }

  error(stepName, error) {
    const logEntry = {
      requestId: this.requestId,
      timestamp: new Date().toISOString(),
      step: stepName,
      level: 'ERROR',
      error: error.message,
      stack: error.stack
    };
    console.error(JSON.stringify(logEntry));
  }

  stepStart(stepName) {
    this.log(stepName, { status: 'started' });
    return Date.now();
  }

  stepEnd(stepName, startTime, data = {}) {
    const runtime = Date.now() - startTime;
    this.log(stepName, { status: 'completed', runtime, ...data });
  }
}
