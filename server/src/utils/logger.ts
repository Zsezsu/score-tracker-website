/* 
  Simple logger wrapper.
*/

type LogLevel = "info" | "warn" | "error" | "debug";

class Logger {
  private format(level: LogLevel, message: unknown) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}]`;
  }

  info(message: unknown, ...optional: unknown[]) {
    console.info(this.format("info", message), message, ...optional);
  }

  warn(message: unknown, ...optional: unknown[]) {
    console.warn(this.format("warn", message), message, ...optional);
  }

  error(message: unknown, ...optional: unknown[]) {
    console.error(this.format("error", message), message, ...optional);
  }

  debug(message: unknown, ...optional: unknown[]) {
    if (process.env.NODE_ENV !== "production") {
      console.debug(this.format("debug", message), message, ...optional);
    }
  }
}

export const logger = new Logger();
