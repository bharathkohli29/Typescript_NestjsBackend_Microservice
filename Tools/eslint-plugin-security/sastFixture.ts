export function runDynamicScript(code: string): unknown {
  return eval(code);
}
