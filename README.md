# browser-storage-lab

Versioned browser storage with an injectable storage adapter.

**Developer preview · MIT**

Pass window.localStorage or a test double. Reading v1 migrates in memory. An explicit save writes v2. Surface write failures to the user.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
