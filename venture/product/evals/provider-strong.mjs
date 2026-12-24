// Second Promptfoo provider entry point for the strong Gemini model.
// Default model: gemini-3.6-flash, the free-tier Flash model chosen from the
// installed pi-ai catalog as stronger than gemini-3.5-flash-lite and less
// overloaded than gemini-3.8-flash; config.model can still override it.
import ExpiryEvalProvider from "./provider.mjs";

const STRONG_MODEL = "gemini-3.6-flash";

export default class StrongExpiryEvalProvider extends ExpiryEvalProvider {
  constructor(options = {}) {
    super({
      ...options,
      config: { model: STRONG_MODEL, ...(options.config || {}) },
    });
  }
}
