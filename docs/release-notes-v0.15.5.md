# DeepSeek Harness GenUI v0.15.5

- Support DeepSeek Harness `0.2.3-alpha.4` alongside the previously supported RC hosts. Generated apps can call tools through the new root registry.
- Expose design settings on the Alpha host's installed plugin page. The browser check installs the packed plugin, saves a design, and verifies it after reload.

On Harness `0.2.3-alpha.4`, use Node.js 24.22.3 or later in the 24.x series.

```sh
dsh plugin --profile web add dsh-plugin-genui@0.15.5 --save-exact
```
