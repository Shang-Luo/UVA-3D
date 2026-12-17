// Dedicated worker. Only structured data and Python source cross this boundary.
importScripts("/python/pyodide.js");
let py, step;
self.onmessage = async ({ data }) => {
  try {
    if (data.code !== undefined) {
      py = await loadPyodide({ indexURL: "/python/" });
      py.globals.set("_source", data.code);
      py.runPython(`
import json
_scope = {'__name__': 'algorithm'}
exec(compile(_source, 'algorithm.py', 'exec'), _scope)
if not callable(_scope.get('step')):
    raise ValueError("请定义 step(state) 函数")
def _run(raw):
    return json.dumps(_scope['step'](json.loads(raw)),allow_nan=False)
`);
      step = py.globals.get("_run");
      self.postMessage({ ready: true });
    } else {
      self.postMessage({ commands: JSON.parse(step(JSON.stringify(data))) });
    }
  } catch (e) {
    self.postMessage({ error: String(e).slice(-550) });
  }
};
