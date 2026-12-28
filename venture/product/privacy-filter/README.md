# OpenAI's Privacy Filter, on your own computer

A trial for step 31. **It is not part of the app**, and only made-up text goes in.

## How to run it

In WSL, on its own disk, because it is slow on the Windows drive:

1. Copy this folder: `cp -r venture/product/privacy-filter ~/.cache/privacy-filter-run`
2. In that copy: `npm ci`, then `node server.mjs`. The first start downloads about 900 MB to `~/.cache/privacy-filter-model`.
3. When it prints `readyMs`, from `venture/product`: `node evals/privacy/measure.mjs http://127.0.0.1:8791`
4. Stop it with Ctrl+C. It needs about 2 GB of memory while it runs.

It listens only on your own computer. The model is [openai/privacy-filter](https://huggingface.co/openai/privacy-filter), Apache 2.0, in its 4-bit form.
