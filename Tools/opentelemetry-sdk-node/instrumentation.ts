export class NestJSTelemetrySDK {
  public static initInstrumentation(): string {
    return `opentelemetry_nestjs_initialized_${Date.now()}`;
  }
}
