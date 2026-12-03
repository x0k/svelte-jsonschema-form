# docs

## 1.18.8

### Patch Changes

- Show the `@sjsf/sveltekit3` version, repository, and changelog on the form actions and remote functions integration pages. ([#545](https://github.com/x0k/svelte-jsonschema-form/pull/545))

- Update the docs site to Astro 7.4.14 and Starlight 0.43.2, and keep declarative shadow DOM content inside `Tabs` so theme demo forms render again. ([#545](https://github.com/x0k/svelte-jsonschema-form/pull/545))

## 1.18.7

### Patch Changes

- Updated dependencies [[`4151da1`](https://github.com/x0k/svelte-jsonschema-form/commit/4151da13f3c394340a82d06aed050f2a9885759c), [`553ee1b`](https://github.com/x0k/svelte-jsonschema-form/commit/553ee1b4b8f4ececb64dd8087c69aedb07c61f5d), [`c6609fc`](https://github.com/x0k/svelte-jsonschema-form/commit/c6609fc1aae02f387267cf839bedf5795fb37afb), [`7ae20b7`](https://github.com/x0k/svelte-jsonschema-form/commit/7ae20b7b57ac3964ea6e206738b26c3240b97a01), [`5e9e47c`](https://github.com/x0k/svelte-jsonschema-form/commit/5e9e47cd54b9fa5da389775e7ef61a87d4c5827f), [`8eef0b3`](https://github.com/x0k/svelte-jsonschema-form/commit/8eef0b3de9686bbd08697b6d264c73762e1fad43), [`c4374ec`](https://github.com/x0k/svelte-jsonschema-form/commit/c4374ecc73a8eeda939c8e7541561596d88935b6), [`4078b90`](https://github.com/x0k/svelte-jsonschema-form/commit/4078b90d83bf30462f5102f32cf7970fb6f99300), [`c48edfd`](https://github.com/x0k/svelte-jsonschema-form/commit/c48edfdbe0361e2add3ef6ae44a2938d9127255a), [`5fd2f77`](https://github.com/x0k/svelte-jsonschema-form/commit/5fd2f77d07cee5bd9b8f1b8ee13baedea53620c1), [`dafc489`](https://github.com/x0k/svelte-jsonschema-form/commit/dafc489cd50d73227597c259e7ceeb1a190f155b), [`b36a7a7`](https://github.com/x0k/svelte-jsonschema-form/commit/b36a7a73e4ffce0f0613f6213434cc50ba81e82c), [`548c374`](https://github.com/x0k/svelte-jsonschema-form/commit/548c37464d9ec7c9e124f7c67076ef8ef6fc8850)]:
  - @sjsf/ata-validator@3.10.0
  - @sjsf/form@3.10.0
  - @sjsf/ajv8-validator@3.10.0
  - @sjsf/schemasafe-validator@3.10.0
  - @sjsf/hyperjump-validator@3.10.0
  - meta@1.0.12
  - @sjsf-lab/beercss-theme@3.4.0
  - @sjsf-lab/shadcn-extras-theme@3.4.3
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/skeleton4-theme@3.7.2
  - @sjsf/basic-theme@3.10.0
  - @sjsf/cfworker-validator@3.10.0
  - @sjsf/daisyui5-theme@3.10.0
  - @sjsf/flowbite-icons@3.10.0
  - @sjsf/flowbite3-theme@3.10.0
  - @sjsf/lucide-icons@3.10.0
  - @sjsf/moving-icons@3.10.0
  - @sjsf/radix-icons@3.10.0
  - @sjsf/shadcn4-theme@3.10.0
  - @sjsf/skeleton5-theme@3.10.0
  - theme-testing@1.0.35
  - @sjsf/valibot-validator@3.10.0
  - @sjsf/zod4-validator@3.10.0

## 1.18.6

### Patch Changes

- Run `precompile-ata-validator` from `precompile-validators`, which chained `precompile-ajv-validator` twice and skipped the ata script. ([#490](https://github.com/x0k/svelte-jsonschema-form/pull/490))
- Updated dependencies [[`703c86b`](https://github.com/x0k/svelte-jsonschema-form/commit/703c86bc2f75bf808181900a1e37929111cafd7e), [`fe8445f`](https://github.com/x0k/svelte-jsonschema-form/commit/fe8445f80999fd8d8599bbee3f59a8285cac3a2c), [`911479b`](https://github.com/x0k/svelte-jsonschema-form/commit/911479b4ec37d6bcfda8cf429fd8cd4022e5af24), [`a663a03`](https://github.com/x0k/svelte-jsonschema-form/commit/a663a03b29acc2b6a7045919ea3afe2a9608d201), [`a30db65`](https://github.com/x0k/svelte-jsonschema-form/commit/a30db65a5f660c5995dd639103e9168c467bb2c2)]:
  - meta@1.0.11
  - @sjsf/ata-validator@3.9.1
  - @sjsf/form@3.9.1
  - @sjsf-lab/beercss-theme@3.4.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf-lab/shadcn-extras-theme@3.4.3
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/skeleton4-theme@3.7.2
  - @sjsf/ajv8-validator@3.9.1
  - @sjsf/basic-theme@3.9.1
  - @sjsf/cfworker-validator@3.9.1
  - @sjsf/daisyui5-theme@3.9.1
  - @sjsf/flowbite-icons@3.9.1
  - @sjsf/flowbite3-theme@3.9.1
  - @sjsf/lucide-icons@3.9.1
  - @sjsf/moving-icons@3.9.1
  - @sjsf/radix-icons@3.9.1
  - @sjsf/schemasafe-validator@3.9.1
  - @sjsf/shadcn4-theme@3.9.1
  - @sjsf/skeleton5-theme@3.9.1
  - theme-testing@1.0.34
  - @sjsf/valibot-validator@3.9.1
  - @sjsf/zod4-validator@3.9.1

## 1.18.5

### Patch Changes

- Added SJSF agent skills for form setup, custom components, schema patterns, SvelteKit, v2 migration, and monorepo development ([#485](https://github.com/x0k/svelte-jsonschema-form/pull/485))

## 1.18.4

### Patch Changes

- Updated dependencies [[`7180d9c`](https://github.com/x0k/svelte-jsonschema-form/commit/7180d9c546e9ec342489266f4db1bd59bd0dd299), [`4118378`](https://github.com/x0k/svelte-jsonschema-form/commit/41183783b600c2a3de618c35e33c673f7ca5bcbf), [`38b877a`](https://github.com/x0k/svelte-jsonschema-form/commit/38b877ab4ce2eb33f9e1e74729481df902372761), [`e1e4a1b`](https://github.com/x0k/svelte-jsonschema-form/commit/e1e4a1b0a3a865f9e2cda4fa455250da1f63e14f), [`4118378`](https://github.com/x0k/svelte-jsonschema-form/commit/41183783b600c2a3de618c35e33c673f7ca5bcbf), [`df64456`](https://github.com/x0k/svelte-jsonschema-form/commit/df644562fdcf5108055432286e7c3e9794f93906), [`df64456`](https://github.com/x0k/svelte-jsonschema-form/commit/df644562fdcf5108055432286e7c3e9794f93906), [`df64456`](https://github.com/x0k/svelte-jsonschema-form/commit/df644562fdcf5108055432286e7c3e9794f93906)]:
  - @sjsf/cfworker-validator@3.9.0
  - @sjsf/form@3.9.0
  - meta@1.0.10
  - @sjsf-lab/beercss-theme@3.4.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf-lab/shadcn-extras-theme@3.4.3
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/skeleton4-theme@3.7.2
  - @sjsf/ajv8-validator@3.9.0
  - @sjsf/ata-validator@3.9.0
  - @sjsf/basic-theme@3.9.0
  - @sjsf/daisyui5-theme@3.9.0
  - @sjsf/flowbite-icons@3.9.0
  - @sjsf/flowbite3-theme@3.9.0
  - @sjsf/lucide-icons@3.9.0
  - @sjsf/moving-icons@3.9.0
  - @sjsf/radix-icons@3.9.0
  - @sjsf/schemasafe-validator@3.9.0
  - @sjsf/shadcn4-theme@3.9.0
  - @sjsf/skeleton5-theme@3.9.0
  - theme-testing@1.0.33
  - @sjsf/valibot-validator@3.9.0
  - @sjsf/zod4-validator@3.9.0

## 1.18.3

### Patch Changes

- Updated dependencies [[`cbd6a75`](https://github.com/x0k/svelte-jsonschema-form/commit/cbd6a753c1d97fb01ac7d9fa6a63917b9c0a7175), [`5e3fba2`](https://github.com/x0k/svelte-jsonschema-form/commit/5e3fba2b35f4fb8f5aa18aa95c4cbb19524e66ae), [`8576331`](https://github.com/x0k/svelte-jsonschema-form/commit/8576331f650bbbf2a9c7e3025e2d2d10dfd13995), [`75dc88e`](https://github.com/x0k/svelte-jsonschema-form/commit/75dc88e90af30af45375a889cbe97546649620bd), [`73e6a8b`](https://github.com/x0k/svelte-jsonschema-form/commit/73e6a8b84dfbfcb1870146c7ebc2afd7bbd6bb09), [`a2f796d`](https://github.com/x0k/svelte-jsonschema-form/commit/a2f796dde94e8b2f01ddcba004f19a45e391e619), [`8c5acbe`](https://github.com/x0k/svelte-jsonschema-form/commit/8c5acbef9cf9fe1e8d6f26ba5df606bf54ce4359), [`4ea5bc8`](https://github.com/x0k/svelte-jsonschema-form/commit/4ea5bc86b1e1e0037cf01fef6031351de85e36ea), [`4ea5bc8`](https://github.com/x0k/svelte-jsonschema-form/commit/4ea5bc86b1e1e0037cf01fef6031351de85e36ea)]:
  - @sjsf/form@3.8.2
  - @sjsf/valibot-validator@3.8.2
  - @sjsf/zod4-validator@3.8.2
  - @sjsf/shadcn4-theme@3.8.2
  - @sjsf-lab/shadcn-extras-theme@3.4.3
  - @sjsf-lab/beercss-theme@3.4.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/skeleton4-theme@3.7.2
  - @sjsf/ajv8-validator@3.8.2
  - @sjsf/ata-validator@3.8.2
  - @sjsf/basic-theme@3.8.2
  - @sjsf/cfworker-validator@3.8.2
  - @sjsf/daisyui5-theme@3.8.2
  - @sjsf/flowbite-icons@3.8.2
  - @sjsf/flowbite3-theme@3.8.2
  - @sjsf/lucide-icons@3.8.2
  - meta@1.0.9
  - @sjsf/moving-icons@3.8.2
  - @sjsf/radix-icons@3.8.2
  - @sjsf/schemasafe-validator@3.8.2
  - @sjsf/skeleton5-theme@3.8.2
  - @sjsf/sveltekit@3.8.2
  - theme-testing@1.0.32

## 1.18.2

### Patch Changes

- Add Standard Schema example for libraries that only implement `StandardSchemaV1` ([#448](https://github.com/x0k/svelte-jsonschema-form/pull/448))

## 1.18.1

### Patch Changes

- Updated dependencies [[`6ebb8e8`](https://github.com/x0k/svelte-jsonschema-form/commit/6ebb8e881ff259e43f6835a6cce366944113d9c5)]:
  - meta@1.0.8

## 1.18.0

### Minor Changes

- Add `@sjsf/skeleton5-theme` package with Skeleton v5 support ([#426](https://github.com/x0k/svelte-jsonschema-form/pull/426))

### Patch Changes

- Updated dependencies [[`78936f0`](https://github.com/x0k/svelte-jsonschema-form/commit/78936f087157eac69c5e52225614bc273d45ac3c), [`7c27d1e`](https://github.com/x0k/svelte-jsonschema-form/commit/7c27d1ea3a9601ffdefb70096c2d2ad0d121f02d), [`d11f390`](https://github.com/x0k/svelte-jsonschema-form/commit/d11f39039489c6c8632d34cff4b2cf1f02ca6a11), [`78f6a88`](https://github.com/x0k/svelte-jsonschema-form/commit/78f6a880971ec28f0dff3167e4b2e3e57bb9368e)]:
  - @sjsf/skeleton5-theme@3.8.0
  - @sjsf/ata-validator@3.8.0
  - @sjsf/form@3.8.0
  - meta@1.0.7
  - @sjsf-lab/beercss-theme@3.3.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf-lab/shadcn-extras-theme@3.4.2
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/skeleton4-theme@3.7.2
  - @sjsf/ajv8-validator@3.8.0
  - @sjsf/basic-theme@3.8.0
  - @sjsf/cfworker-validator@3.8.0
  - @sjsf/daisyui5-theme@3.8.0
  - @sjsf/flowbite-icons@3.8.0
  - @sjsf/flowbite3-theme@3.8.0
  - @sjsf/lucide-icons@3.8.0
  - @sjsf/moving-icons@3.8.0
  - @sjsf/radix-icons@3.8.0
  - @sjsf/schemasafe-validator@3.8.0
  - @sjsf/shadcn4-theme@3.8.0
  - @sjsf/sveltekit@3.8.0
  - theme-testing@1.0.31
  - @sjsf/valibot-validator@3.8.0
  - @sjsf/zod4-validator@3.8.0

## 1.17.2

### Patch Changes

- Updated dependencies [[`e30f1ee`](https://github.com/x0k/svelte-jsonschema-form/commit/e30f1ee5d3702cde5ead268485351dc1f5a2f447)]:
  - @sjsf/ajv8-validator@3.7.2
  - @sjsf/basic-theme@3.7.2
  - @sjsf/cfworker-validator@3.7.2
  - @sjsf/daisyui5-theme@3.7.2
  - @sjsf/flowbite3-theme@3.7.2
  - @sjsf/flowbite-icons@3.7.2
  - @sjsf/form@3.7.2
  - @sjsf/lucide-icons@3.7.2
  - @sjsf/moving-icons@3.7.2
  - @sjsf/radix-icons@3.7.2
  - @sjsf/schemasafe-validator@3.7.2
  - @sjsf/shadcn4-theme@3.7.2
  - @sjsf/skeleton4-theme@3.7.2
  - @sjsf/sveltekit@3.7.2
  - @sjsf/valibot-validator@3.7.2
  - @sjsf/zod4-validator@3.7.2
  - @sjsf-lab/beercss-theme@3.3.0
  - @sjsf-lab/shadcn-extras-theme@3.4.2
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/skeleton3-theme@3.1.1
  - meta@1.0.6
  - theme-testing@1.0.30
  - @sjsf-lab/ata-validator@3.2.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2

## 1.17.1

### Patch Changes

- Updated dependencies [[`1e90ecc`](https://github.com/x0k/svelte-jsonschema-form/commit/1e90ecc284ab5894ab861148e0f1d351eaddb655)]:
  - @sjsf/sveltekit@3.7.1
  - meta@1.0.5
  - @sjsf/ajv8-validator@3.7.1
  - @sjsf/basic-theme@3.7.1
  - @sjsf/daisyui5-theme@3.7.1
  - @sjsf/flowbite-icons@3.7.1
  - @sjsf/flowbite3-theme@3.7.1
  - @sjsf/form@3.7.1
  - @sjsf/moving-icons@3.7.1
  - @sjsf/schemasafe-validator@3.7.1
  - @sjsf/shadcn4-theme@3.7.1
  - @sjsf/valibot-validator@3.7.1
  - @sjsf/zod4-validator@3.7.1
  - @sjsf/skeleton4-theme@3.7.1
  - @sjsf/cfworker-validator@3.7.1
  - @sjsf/lucide-icons@3.7.1
  - @sjsf/radix-icons@3.7.1
  - @sjsf-lab/beercss-theme@3.3.0
  - @sjsf-lab/shadcn-extras-theme@3.4.2
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/skeleton3-theme@3.1.1
  - theme-testing@1.0.29
  - @sjsf-lab/ata-validator@3.2.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.2

## 1.17.0

### Minor Changes

- Add the ability to switch themes and create sandboxes based on demos ([#390](https://github.com/x0k/svelte-jsonschema-form/pull/390))

### Patch Changes

- Add tags and a description for basic and advanced examples ([#390](https://github.com/x0k/svelte-jsonschema-form/pull/390))

- Replace links to advanced examples with open in sandbox buttons ([#401](https://github.com/x0k/svelte-jsonschema-form/pull/401))

- Fix hyperjump compile schema script ([#386](https://github.com/x0k/svelte-jsonschema-form/pull/386))

- Update theme UI option references ([#402](https://github.com/x0k/svelte-jsonschema-form/pull/402))

- Updated dependencies [[`05c548f`](https://github.com/x0k/svelte-jsonschema-form/commit/05c548f2bc2d89867e87479150af1c7289cd7474), [`c9c91dc`](https://github.com/x0k/svelte-jsonschema-form/commit/c9c91dc46081883bd468282bbe09584178bc5d4f), [`d4e6e8d`](https://github.com/x0k/svelte-jsonschema-form/commit/d4e6e8d592307d367489005d79fb97aa2af764c0), [`2018c3a`](https://github.com/x0k/svelte-jsonschema-form/commit/2018c3a03ed757c57d713bbbb0278324c24878d2), [`3ba0ae7`](https://github.com/x0k/svelte-jsonschema-form/commit/3ba0ae7aab68632ed91fe4b5806af8efeddf2603), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`c3d44c0`](https://github.com/x0k/svelte-jsonschema-form/commit/c3d44c0822b997ca579aaa01e2f1682100e2b400), [`fd3b45b`](https://github.com/x0k/svelte-jsonschema-form/commit/fd3b45b5fe933eaa787f293ea6f8fd5a5849844b), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`d4e6e8d`](https://github.com/x0k/svelte-jsonschema-form/commit/d4e6e8d592307d367489005d79fb97aa2af764c0), [`202f9b6`](https://github.com/x0k/svelte-jsonschema-form/commit/202f9b64e997efa5446eef27a49686c727b9898a), [`0e3415e`](https://github.com/x0k/svelte-jsonschema-form/commit/0e3415ed8da63eb11f768aeb0fa6811b8a3d7708), [`4cfe8af`](https://github.com/x0k/svelte-jsonschema-form/commit/4cfe8af2eb314902f8942a7494d91c28cf76d02b), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`674d4aa`](https://github.com/x0k/svelte-jsonschema-form/commit/674d4aaa09c71020b83b04e5c8bee654caa783be), [`d4e6e8d`](https://github.com/x0k/svelte-jsonschema-form/commit/d4e6e8d592307d367489005d79fb97aa2af764c0), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`d4e6e8d`](https://github.com/x0k/svelte-jsonschema-form/commit/d4e6e8d592307d367489005d79fb97aa2af764c0), [`2018c3a`](https://github.com/x0k/svelte-jsonschema-form/commit/2018c3a03ed757c57d713bbbb0278324c24878d2), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`bc30239`](https://github.com/x0k/svelte-jsonschema-form/commit/bc302395e8d3589d3681d9c0de2ea36eeacf56db), [`d4e6e8d`](https://github.com/x0k/svelte-jsonschema-form/commit/d4e6e8d592307d367489005d79fb97aa2af764c0), [`2a9490c`](https://github.com/x0k/svelte-jsonschema-form/commit/2a9490cc0e9f73f1023c1a88129b909b7ffed35f), [`2018c3a`](https://github.com/x0k/svelte-jsonschema-form/commit/2018c3a03ed757c57d713bbbb0278324c24878d2), [`674d4aa`](https://github.com/x0k/svelte-jsonschema-form/commit/674d4aaa09c71020b83b04e5c8bee654caa783be), [`0fe38d2`](https://github.com/x0k/svelte-jsonschema-form/commit/0fe38d2dc0b0d3f0242fbbbafb764ae43557be3d), [`2018c3a`](https://github.com/x0k/svelte-jsonschema-form/commit/2018c3a03ed757c57d713bbbb0278324c24878d2)]:
  - @sjsf/form@3.7.0
  - @sjsf/daisyui5-theme@3.7.0
  - @sjsf/shadcn4-theme@3.7.0
  - @sjsf-lab/ata-validator@3.2.0
  - @sjsf-lab/hyperjump-validator@3.1.0
  - @sjsf/ajv8-validator@3.7.0
  - @sjsf/valibot-validator@3.7.0
  - @sjsf/shadcn-theme@3.1.2
  - @sjsf-lab/shadcn-extras-theme@3.4.2
  - @sjsf/zod4-validator@3.7.0
  - @sjsf/sveltekit@3.7.0
  - @sjsf-lab/beercss-theme@3.3.0
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/basic-theme@3.7.0
  - @sjsf/cfworker-validator@3.7.0
  - @sjsf/flowbite-icons@3.7.0
  - @sjsf/flowbite3-theme@3.7.0
  - @sjsf/lucide-icons@3.7.0
  - meta@1.0.4
  - @sjsf/moving-icons@3.7.0
  - @sjsf/radix-icons@3.7.0
  - @sjsf/schemasafe-validator@3.7.0
  - @sjsf/skeleton4-theme@3.7.0
  - theme-testing@1.0.28

## 1.16.2

### Patch Changes

- Updated dependencies [[`8955fa5`](https://github.com/x0k/svelte-jsonschema-form/commit/8955fa51295ffd332012008683967e68a2c7051e)]:
  - @sjsf-lab/ata-validator@3.1.1

## 1.16.1

### Patch Changes

- Updated dependencies [[`639a816`](https://github.com/x0k/svelte-jsonschema-form/commit/639a816861c1d6082de8e56145d0e8298aac9872), [`639a816`](https://github.com/x0k/svelte-jsonschema-form/commit/639a816861c1d6082de8e56145d0e8298aac9872)]:
  - @sjsf-lab/ata-validator@3.1.0

## 1.16.0

### Minor Changes

- Add `deprecated-keyword` example ([#373](https://github.com/x0k/svelte-jsonschema-form/pull/373))

- Add `@sjsf-lab/hyperjump-validator` page ([#364](https://github.com/x0k/svelte-jsonschema-form/pull/364))

### Patch Changes

- Use Svelte CLI for package installation ([#356](https://github.com/x0k/svelte-jsonschema-form/pull/356))

- Add changelogs for new packages ([#378](https://github.com/x0k/svelte-jsonschema-form/pull/378))

- Updated dependencies [[`387f572`](https://github.com/x0k/svelte-jsonschema-form/commit/387f572cde0bec9e6403b1caee63f42e06baab7c), [`c437f1e`](https://github.com/x0k/svelte-jsonschema-form/commit/c437f1e6a414d3be46ceda65193856bd205fcf39), [`b926817`](https://github.com/x0k/svelte-jsonschema-form/commit/b926817ac7984364b0f7ab61fc7d21233a9786e3), [`6329bda`](https://github.com/x0k/svelte-jsonschema-form/commit/6329bda88759c276ec4abc22535aaaac2ea5694d), [`7ad3034`](https://github.com/x0k/svelte-jsonschema-form/commit/7ad30345506ac99e0597e661a1ed41398c3c67d4), [`d6ae3ee`](https://github.com/x0k/svelte-jsonschema-form/commit/d6ae3ee41dcb09fa9b2e2524cd8b2d9710dc532c), [`4e0e296`](https://github.com/x0k/svelte-jsonschema-form/commit/4e0e296418758be217e77f0abd5e7cebbc125930), [`57ecfa6`](https://github.com/x0k/svelte-jsonschema-form/commit/57ecfa66515b33b43f2cf63c24c5d4a1e4f02054), [`1399898`](https://github.com/x0k/svelte-jsonschema-form/commit/1399898032240a02b9b1d75f1dbff5a341ed99db), [`f5a156d`](https://github.com/x0k/svelte-jsonschema-form/commit/f5a156df0a5a74814f719cd3e2b4594459c90ff7), [`0b2bb7c`](https://github.com/x0k/svelte-jsonschema-form/commit/0b2bb7cfcfd7f5e118777e2b407c9a960c29366d)]:
  - @sjsf/form@3.6.0
  - @sjsf-lab/hyperjump-validator@3.0.0
  - @sjsf-lab/shadcn-extras-theme@3.4.1
  - @sjsf/ajv8-validator@3.6.0
  - @sjsf-lab/ata-validator@3.0.0
  - @sjsf-lab/beercss-theme@3.3.0
  - @sjsf-lab/svar-theme@3.3.0
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.1
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/basic-theme@3.6.0
  - @sjsf/cfworker-validator@3.6.0
  - @sjsf/daisyui5-theme@3.6.0
  - @sjsf/flowbite-icons@3.6.0
  - @sjsf/flowbite3-theme@3.6.0
  - @sjsf/lucide-icons@3.6.0
  - @sjsf/moving-icons@3.6.0
  - @sjsf/radix-icons@3.6.0
  - @sjsf/schemasafe-validator@3.6.0
  - @sjsf/shadcn4-theme@3.6.0
  - @sjsf/skeleton4-theme@3.6.0
  - @sjsf/sveltekit@3.6.0
  - theme-testing@1.0.27
  - @sjsf/valibot-validator@3.6.0
  - @sjsf/zod4-validator@3.6.0

## 1.15.2

### Patch Changes

- Updated dependencies [[`0d4e781`](https://github.com/x0k/svelte-jsonschema-form/commit/0d4e78159f83cb9eff8b297450fe4a8e2451500b)]:
  - @sjsf/skeleton3-theme@3.1.1
  - @sjsf/flowbite-theme@3.1.1
  - @sjsf/daisyui-theme@3.1.1
  - @sjsf/shadcn-theme@3.1.1

## 1.15.1

### Patch Changes

- Add `remote-enum` example ([#350](https://github.com/x0k/svelte-jsonschema-form/pull/350))

- Updated dependencies [[`4d1dfe2`](https://github.com/x0k/svelte-jsonschema-form/commit/4d1dfe2f644948639fffafbef0e35cf32bcd5529), [`059b8c8`](https://github.com/x0k/svelte-jsonschema-form/commit/059b8c80afd73d7086fd0d4d883001d1de6dffaa), [`251fa20`](https://github.com/x0k/svelte-jsonschema-form/commit/251fa2002322ffed67cb5f99ff8297dcbc011910), [`37c8957`](https://github.com/x0k/svelte-jsonschema-form/commit/37c8957421da43f04cfc2a66e638221cc99935e9), [`251fa20`](https://github.com/x0k/svelte-jsonschema-form/commit/251fa2002322ffed67cb5f99ff8297dcbc011910), [`1811852`](https://github.com/x0k/svelte-jsonschema-form/commit/181185202c788f1bc8788ecb7dcf852498831c69), [`4d1dfe2`](https://github.com/x0k/svelte-jsonschema-form/commit/4d1dfe2f644948639fffafbef0e35cf32bcd5529), [`059b8c8`](https://github.com/x0k/svelte-jsonschema-form/commit/059b8c80afd73d7086fd0d4d883001d1de6dffaa), [`059b8c8`](https://github.com/x0k/svelte-jsonschema-form/commit/059b8c80afd73d7086fd0d4d883001d1de6dffaa), [`101bcce`](https://github.com/x0k/svelte-jsonschema-form/commit/101bcce9acb3d932ef2710507a4a048db42838b8)]:
  - @sjsf/form@3.5.0
  - @sjsf/schemasafe-validator@3.5.0
  - @sjsf/cfworker-validator@3.5.0
  - @sjsf/valibot-validator@3.5.0
  - @sjsf/flowbite-theme@3.1.0
  - @sjsf/flowbite3-theme@3.5.0
  - @sjsf/skeleton3-theme@3.1.0
  - @sjsf/skeleton4-theme@3.5.0
  - @sjsf-lab/shadcn-extras-theme@3.4.0
  - @sjsf/ajv8-validator@3.5.0
  - @sjsf/daisyui-theme@3.1.0
  - @sjsf/daisyui5-theme@3.5.0
  - @sjsf/flowbite-icons@3.5.0
  - @sjsf/zod4-validator@3.5.0
  - @sjsf/shadcn-theme@3.1.0
  - @sjsf/shadcn4-theme@3.5.0
  - @sjsf/lucide-icons@3.5.0
  - @sjsf/moving-icons@3.5.0
  - @sjsf/basic-theme@3.5.0
  - @sjsf/radix-icons@3.5.0
  - @sjsf/sveltekit@3.5.0
  - @sjsf-lab/beercss-theme@3.3.0
  - @sjsf-lab/svar-theme@3.3.0
  - theme-testing@1.0.26

## 1.15.0

### Minor Changes

- Add `anti-patterns` page ([`053e85a`](https://github.com/x0k/svelte-jsonschema-form/commit/053e85ae00e6b9d9726aba8edc074732ac0a87a5))

### Patch Changes

- Fix get started link for theme pages ([`ef3c5b0`](https://github.com/x0k/svelte-jsonschema-form/commit/ef3c5b0d7d02520817eccba7bd2c02697d4efbfd))

- Update `Working with enumerations` section ([#340](https://github.com/x0k/svelte-jsonschema-form/pull/340))

- Updated dependencies [[`d2b2317`](https://github.com/x0k/svelte-jsonschema-form/commit/d2b231748792215b46f17e8400251e3d581bda12), [`de8780b`](https://github.com/x0k/svelte-jsonschema-form/commit/de8780be745b9ca7503322d35e6501f00c455875), [`e44b837`](https://github.com/x0k/svelte-jsonschema-form/commit/e44b837cf6d48a4f4db3963480584f855826fcf3), [`94c2d0c`](https://github.com/x0k/svelte-jsonschema-form/commit/94c2d0ca7f131ba4e790df7999661e309fdb923f), [`4277b7c`](https://github.com/x0k/svelte-jsonschema-form/commit/4277b7c5559436a19294a39176f76c535f4df25d), [`e1fcb52`](https://github.com/x0k/svelte-jsonschema-form/commit/e1fcb52a07a6ef05750e3f199068e73cadbc3239), [`e8619e4`](https://github.com/x0k/svelte-jsonschema-form/commit/e8619e4bf496be2c5bd1356e793dafdd6959400d), [`49c9df2`](https://github.com/x0k/svelte-jsonschema-form/commit/49c9df2d7bbf5f58e0aaab43c39fb8ca39ea46d9), [`70cbcac`](https://github.com/x0k/svelte-jsonschema-form/commit/70cbcaceb5400446130bcd336d7af01a92ab2027), [`a9f6cc1`](https://github.com/x0k/svelte-jsonschema-form/commit/a9f6cc12e077b195ac9f9c75cb5f7c0f21d6b16a), [`b5786cf`](https://github.com/x0k/svelte-jsonschema-form/commit/b5786cfd0e2675d6ae55a197fb8f0f48a9afc77c)]:
  - @sjsf/form@3.4.0
  - @sjsf-lab/shadcn-extras-theme@3.3.0
  - @sjsf/ajv8-validator@3.4.0
  - @sjsf/shadcn4-theme@3.4.0
  - @sjsf-lab/beercss-theme@3.2.2
  - @sjsf-lab/svar-theme@3.2.1
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/basic-theme@3.4.0
  - @sjsf/cfworker-validator@3.4.0
  - @sjsf/daisyui5-theme@3.4.0
  - @sjsf/flowbite-icons@3.4.0
  - @sjsf/flowbite3-theme@3.4.0
  - @sjsf/lucide-icons@3.4.0
  - @sjsf/moving-icons@3.4.0
  - @sjsf/radix-icons@3.4.0
  - @sjsf/schemasafe-validator@3.4.0
  - @sjsf/skeleton4-theme@3.4.0
  - @sjsf/sveltekit@3.4.0
  - theme-testing@1.0.25
  - @sjsf/valibot-validator@3.4.0
  - @sjsf/zod4-validator@3.4.0

## 1.14.0

### Minor Changes

- Add `nullable-fields` advanced example ([#337](https://github.com/x0k/svelte-jsonschema-form/pull/337))

- Add `llms.txt` files ([#332](https://github.com/x0k/svelte-jsonschema-form/pull/332))

### Patch Changes

- Updated dependencies [[`01c0577`](https://github.com/x0k/svelte-jsonschema-form/commit/01c0577943ec2178bd80d2b8ea634bc2023983a6), [`277e539`](https://github.com/x0k/svelte-jsonschema-form/commit/277e539f22b6bf3b3b4fe7c89e8674a70b6424d6), [`8db4ae8`](https://github.com/x0k/svelte-jsonschema-form/commit/8db4ae82f355b19ed9a0587fb6fcc0ef69984805), [`b9c0139`](https://github.com/x0k/svelte-jsonschema-form/commit/b9c0139f0c864d8fb66c0a4edec2bbf25774cb7c)]:
  - @sjsf/form@3.3.2
  - @sjsf-lab/shadcn-extras-theme@3.2.2
  - @sjsf/shadcn4-theme@3.3.2
  - @sjsf/lucide-icons@3.3.2
  - @sjsf-lab/beercss-theme@3.2.2
  - @sjsf-lab/svar-theme@3.2.1
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/ajv8-validator@3.3.2
  - @sjsf/basic-theme@3.3.2
  - @sjsf/cfworker-validator@3.3.2
  - @sjsf/daisyui5-theme@3.3.2
  - @sjsf/flowbite-icons@3.3.2
  - @sjsf/flowbite3-theme@3.3.2
  - @sjsf/moving-icons@3.3.2
  - @sjsf/radix-icons@3.3.2
  - @sjsf/schemasafe-validator@3.3.2
  - @sjsf/skeleton4-theme@3.3.2
  - @sjsf/sveltekit@3.3.2
  - theme-testing@1.0.24
  - @sjsf/valibot-validator@3.3.2
  - @sjsf/zod4-validator@3.3.2

## 1.13.2

### Patch Changes

- Add `enum-widgets` example ([#325](https://github.com/x0k/svelte-jsonschema-form/pull/325))

- Updated dependencies [[`134e9e4`](https://github.com/x0k/svelte-jsonschema-form/commit/134e9e415ccdd1ecc893a176cd536434658f70b9), [`c59045b`](https://github.com/x0k/svelte-jsonschema-form/commit/c59045b216c19603fbad512b89bbcfafb714dfb6), [`451f04c`](https://github.com/x0k/svelte-jsonschema-form/commit/451f04c4cd31851fb2eb85c02237d0f92c8a36cf), [`c59045b`](https://github.com/x0k/svelte-jsonschema-form/commit/c59045b216c19603fbad512b89bbcfafb714dfb6)]:
  - @sjsf/form@3.3.1
  - @sjsf-lab/shadcn-extras-theme@3.2.1
  - @sjsf/shadcn4-theme@3.3.1
  - @sjsf/lucide-icons@3.3.1
  - @sjsf-lab/beercss-theme@3.2.2
  - @sjsf-lab/svar-theme@3.2.1
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/ajv8-validator@3.3.1
  - @sjsf/basic-theme@3.3.1
  - @sjsf/cfworker-validator@3.3.1
  - @sjsf/daisyui5-theme@3.3.1
  - @sjsf/flowbite-icons@3.3.1
  - @sjsf/flowbite3-theme@3.3.1
  - @sjsf/moving-icons@3.3.1
  - @sjsf/radix-icons@3.3.1
  - @sjsf/schemasafe-validator@3.3.1
  - @sjsf/skeleton4-theme@3.3.1
  - @sjsf/sveltekit@3.3.1
  - theme-testing@1.0.23
  - @sjsf/valibot-validator@3.3.1
  - @sjsf/zod4-validator@3.3.1

## 1.13.1

### Patch Changes

- Updated dependencies [[`bd01b3d`](https://github.com/x0k/svelte-jsonschema-form/commit/bd01b3d99369d2b16c98a8ea42f50074386a7fe9), [`bd01b3d`](https://github.com/x0k/svelte-jsonschema-form/commit/bd01b3d99369d2b16c98a8ea42f50074386a7fe9)]:
  - @sjsf/shadcn4-theme@3.3.0
  - @sjsf/form@3.3.0
  - @sjsf-lab/shadcn-extras-theme@3.2.0
  - @sjsf-lab/beercss-theme@3.2.2
  - @sjsf-lab/svar-theme@3.2.1
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/ajv8-validator@3.3.0
  - @sjsf/basic-theme@3.3.0
  - @sjsf/cfworker-validator@3.3.0
  - @sjsf/daisyui5-theme@3.3.0
  - @sjsf/flowbite-icons@3.3.0
  - @sjsf/flowbite3-theme@3.3.0
  - @sjsf/lucide-icons@3.3.0
  - @sjsf/moving-icons@3.3.0
  - @sjsf/radix-icons@3.3.0
  - @sjsf/schemasafe-validator@3.3.0
  - @sjsf/skeleton4-theme@3.3.0
  - @sjsf/sveltekit@3.3.0
  - theme-testing@1.0.22
  - @sjsf/valibot-validator@3.3.0
  - @sjsf/zod4-validator@3.3.0

## 1.13.0

### Minor Changes

- Add `multi-step` advanced example ([#316](https://github.com/x0k/svelte-jsonschema-form/pull/316))

- Add `Dynamic forms` guide ([#319](https://github.com/x0k/svelte-jsonschema-form/pull/319))

### Patch Changes

- Updated dependencies [[`6f257a2`](https://github.com/x0k/svelte-jsonschema-form/commit/6f257a25251492f1b7da2599fdcbeac6266333f9), [`56a5d04`](https://github.com/x0k/svelte-jsonschema-form/commit/56a5d042c57bb75ba82b38dd0ca1e7c53f6a0047), [`f685470`](https://github.com/x0k/svelte-jsonschema-form/commit/f6854709cd47e4239fd79cecda38015fa466e0f6), [`f685470`](https://github.com/x0k/svelte-jsonschema-form/commit/f6854709cd47e4239fd79cecda38015fa466e0f6), [`f685470`](https://github.com/x0k/svelte-jsonschema-form/commit/f6854709cd47e4239fd79cecda38015fa466e0f6), [`0d244ac`](https://github.com/x0k/svelte-jsonschema-form/commit/0d244acfbffa345cef8ddbb8dcc0d6d7e69732d5), [`3d3fb34`](https://github.com/x0k/svelte-jsonschema-form/commit/3d3fb34b0c000885e9035f9bc518a3904224347e)]:
  - @sjsf/skeleton4-theme@3.2.2
  - @sjsf-lab/beercss-theme@3.2.2
  - @sjsf/shadcn4-theme@3.2.2
  - @sjsf-lab/shadcn-extras-theme@3.2.0
  - @sjsf/lucide-icons@3.2.2
  - @sjsf/moving-icons@3.2.2
  - @sjsf/ajv8-validator@3.2.2
  - @sjsf/basic-theme@3.2.2
  - @sjsf/daisyui5-theme@3.2.2
  - @sjsf/flowbite-icons@3.2.2
  - @sjsf/flowbite3-theme@3.2.2
  - @sjsf/form@3.2.2
  - @sjsf/schemasafe-validator@3.2.2
  - @sjsf/sveltekit@3.2.2
  - @sjsf/valibot-validator@3.2.2
  - @sjsf/zod4-validator@3.2.2
  - @sjsf/cfworker-validator@3.2.2
  - @sjsf/radix-icons@3.2.2
  - @sjsf-lab/svar-theme@3.2.1
  - @sjsf/skeleton3-theme@3.0.1
  - theme-testing@1.0.21
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0

## 1.12.1

### Patch Changes

- Updated dependencies [[`d082447`](https://github.com/x0k/svelte-jsonschema-form/commit/d08244729655b8891e9a025b4dd83004064592e2)]:
  - @sjsf-lab/beercss-theme@3.2.1

## 1.12.0

### Minor Changes

- Add `draft-2020-12` advanced example ([#300](https://github.com/x0k/svelte-jsonschema-form/pull/300))

- Use `json-schema-to-valibot` in advanced examples to convert to a Valibot schema ([#301](https://github.com/x0k/svelte-jsonschema-form/pull/301))

### Patch Changes

- Use `json-schema-to-zod` in advanced examples to convert to a zod schema ([#299](https://github.com/x0k/svelte-jsonschema-form/pull/299))

- - Add `getSubtreePaths` form method ([#292](https://github.com/x0k/svelte-jsonschema-form/pull/292))
  - Add `date-range-picker` and `range-slider` widget definitions
  - Clarify caution on Reusable defaults page
  - Provide an example of using components from the code base for the `shadcn` theme

- Add a note about the need to interrupt asynchronous tasks ([#294](https://github.com/x0k/svelte-jsonschema-form/pull/294))

- Categorize basic examples ([#292](https://github.com/x0k/svelte-jsonschema-form/pull/292))

- Add examples of component types to the `Theme` page ([#297](https://github.com/x0k/svelte-jsonschema-form/pull/297))

- Updated dependencies [[`2fba517`](https://github.com/x0k/svelte-jsonschema-form/commit/2fba51720b4790a88ce00e7584e2ce8a483a9502), [`0f3cc2d`](https://github.com/x0k/svelte-jsonschema-form/commit/0f3cc2dc252acfcc880ee7a97777d6e77eb31fed), [`90367f6`](https://github.com/x0k/svelte-jsonschema-form/commit/90367f68d831761e715713667a8bd57a6fdfa532), [`e9ca40b`](https://github.com/x0k/svelte-jsonschema-form/commit/e9ca40bdd70c140da75b8bf4e8d8cd572afdf23a), [`8236c6b`](https://github.com/x0k/svelte-jsonschema-form/commit/8236c6bf03152fd332f6acb4d6d71400369cfb43), [`8236c6b`](https://github.com/x0k/svelte-jsonschema-form/commit/8236c6bf03152fd332f6acb4d6d71400369cfb43), [`50aa738`](https://github.com/x0k/svelte-jsonschema-form/commit/50aa738b4386beb52b9078c81c95883a56386cb0)]:
  - @sjsf/sveltekit@3.2.1
  - @sjsf/form@3.2.1
  - @sjsf-lab/svar-theme@3.2.1
  - @sjsf-lab/beercss-theme@3.2.0
  - @sjsf-lab/shadcn-extras-theme@3.1.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/ajv8-validator@3.2.1
  - @sjsf/basic-theme@3.2.1
  - @sjsf/cfworker-validator@3.2.1
  - @sjsf/daisyui5-theme@3.2.1
  - @sjsf/flowbite-icons@3.2.1
  - @sjsf/flowbite3-theme@3.2.1
  - @sjsf/lucide-icons@3.2.1
  - @sjsf/moving-icons@3.2.1
  - @sjsf/radix-icons@3.2.1
  - @sjsf/schemasafe-validator@3.2.1
  - @sjsf/shadcn4-theme@3.2.1
  - @sjsf/skeleton4-theme@3.2.1
  - theme-testing@1.0.20
  - @sjsf/valibot-validator@3.2.1
  - @sjsf/zod4-validator@3.2.1

## 1.11.1

### Patch Changes

- Updated dependencies [[`e4001c6`](https://github.com/x0k/svelte-jsonschema-form/commit/e4001c62e010adb122d1d820311a7de6fdda2d47), [`e4c10c0`](https://github.com/x0k/svelte-jsonschema-form/commit/e4c10c056807c6f105725cd5c62d0a5f63229462), [`93c3c28`](https://github.com/x0k/svelte-jsonschema-form/commit/93c3c28e5ab66cb9945114ba60e5d83bd1e053e7), [`2aed532`](https://github.com/x0k/svelte-jsonschema-form/commit/2aed53299b8387d38e362c03ea4bc3a544506fe8), [`93c3c28`](https://github.com/x0k/svelte-jsonschema-form/commit/93c3c28e5ab66cb9945114ba60e5d83bd1e053e7), [`2aed532`](https://github.com/x0k/svelte-jsonschema-form/commit/2aed53299b8387d38e362c03ea4bc3a544506fe8), [`109d074`](https://github.com/x0k/svelte-jsonschema-form/commit/109d0742b6489e3e6b9fd0460aaca77abd6dffab), [`109d074`](https://github.com/x0k/svelte-jsonschema-form/commit/109d0742b6489e3e6b9fd0460aaca77abd6dffab)]:
  - @sjsf/flowbite3-theme@3.2.0
  - @sjsf/valibot-validator@3.2.0
  - @sjsf/form@3.2.0
  - @sjsf/skeleton4-theme@3.2.0
  - @sjsf/shadcn4-theme@3.2.0
  - @sjsf-lab/svar-theme@3.2.0
  - @sjsf-lab/beercss-theme@3.2.0
  - @sjsf-lab/shadcn-extras-theme@3.1.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/ajv8-validator@3.2.0
  - @sjsf/basic-theme@3.2.0
  - @sjsf/cfworker-validator@3.2.0
  - @sjsf/daisyui5-theme@3.2.0
  - @sjsf/flowbite-icons@3.2.0
  - @sjsf/lucide-icons@3.2.0
  - @sjsf/moving-icons@3.2.0
  - @sjsf/radix-icons@3.2.0
  - @sjsf/schemasafe-validator@3.2.0
  - @sjsf/sveltekit@3.2.0
  - theme-testing@1.0.19
  - @sjsf/zod4-validator@3.2.0

## 1.11.0

### Minor Changes

- Add `label-on-left` example ([#277](https://github.com/x0k/svelte-jsonschema-form/pull/277))

- Add dynamic schema examples ([#276](https://github.com/x0k/svelte-jsonschema-form/pull/276))

- Add `beercss` theme ([#280](https://github.com/x0k/svelte-jsonschema-form/pull/280))

- Add `schema-transformation` example ([#270](https://github.com/x0k/svelte-jsonschema-form/pull/270))

- Add the `Working with enumerations` section to the custom components page ([#273](https://github.com/x0k/svelte-jsonschema-form/pull/273))

- Add `LLMs` page ([#275](https://github.com/x0k/svelte-jsonschema-form/pull/275))

- Add Pico CSS demo ([#272](https://github.com/x0k/svelte-jsonschema-form/pull/272))

### Patch Changes

- Enable links validation ([#274](https://github.com/x0k/svelte-jsonschema-form/pull/274))

- Update validator extension example ([#275](https://github.com/x0k/svelte-jsonschema-form/pull/275))

- Sync reactive flow diagram ([#275](https://github.com/x0k/svelte-jsonschema-form/pull/275))

- Mention dynamic schemas in Advanced API section ([#275](https://github.com/x0k/svelte-jsonschema-form/pull/275))

- Updated dependencies [[`34ce957`](https://github.com/x0k/svelte-jsonschema-form/commit/34ce95794bb33ff6199556f27799045c10da8da9), [`750e8d3`](https://github.com/x0k/svelte-jsonschema-form/commit/750e8d32c94f79de48bbd26275b3008cfc9f7949), [`a9a773a`](https://github.com/x0k/svelte-jsonschema-form/commit/a9a773a4eb9d2baf6404e8f63044ba500a68086f), [`750e8d3`](https://github.com/x0k/svelte-jsonschema-form/commit/750e8d32c94f79de48bbd26275b3008cfc9f7949)]:
  - @sjsf/flowbite3-theme@3.1.1
  - @sjsf/skeleton4-theme@3.1.1
  - @sjsf/daisyui5-theme@3.1.1
  - @sjsf/shadcn4-theme@3.1.1
  - @sjsf/basic-theme@3.1.1
  - @sjsf-lab/beercss-theme@3.2.0
  - @sjsf-lab/svar-theme@3.1.1
  - @sjsf/form@3.1.1
  - @sjsf-lab/shadcn-extras-theme@3.1.0
  - @sjsf/sveltekit@3.1.1
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/ajv8-validator@3.1.1
  - @sjsf/cfworker-validator@3.1.1
  - @sjsf/flowbite-icons@3.1.1
  - @sjsf/lucide-icons@3.1.1
  - @sjsf/moving-icons@3.1.1
  - @sjsf/radix-icons@3.1.1
  - @sjsf/schemasafe-validator@3.1.1
  - theme-testing@1.0.18
  - @sjsf/valibot-validator@3.1.1
  - @sjsf/zod4-validator@3.1.1

## 1.10.0

### Minor Changes

- Display packages metadata ([#268](https://github.com/x0k/svelte-jsonschema-form/pull/268))

### Patch Changes

- Add a warning about the issue with overwriting defaults ([#256](https://github.com/x0k/svelte-jsonschema-form/pull/256))

- Remove the `new` badges ([#260](https://github.com/x0k/svelte-jsonschema-form/pull/260))

- Add `validateByRetrievedSchema` form option ([#259](https://github.com/x0k/svelte-jsonschema-form/pull/259))

- Updated dependencies [[`7cd8693`](https://github.com/x0k/svelte-jsonschema-form/commit/7cd86931078ea56a3e2e6a7b82c5c859ac778d91), [`2be578c`](https://github.com/x0k/svelte-jsonschema-form/commit/2be578c48423ad0fe6e762f1a1f64ceaeeb36f41), [`89735c8`](https://github.com/x0k/svelte-jsonschema-form/commit/89735c84083299de1d148f5550ab18d79200ad55), [`3ac9807`](https://github.com/x0k/svelte-jsonschema-form/commit/3ac98076ab05eb39fdb500bd067a9ec42a0aa5da), [`37d4599`](https://github.com/x0k/svelte-jsonschema-form/commit/37d4599f886d152d37ae0936f48be122314412ca), [`a42e942`](https://github.com/x0k/svelte-jsonschema-form/commit/a42e9427645265bf841fed566a31a2fdaa145f74), [`f60ca30`](https://github.com/x0k/svelte-jsonschema-form/commit/f60ca30907f8fb2806c8eae425db24374a0760d1), [`7cd8693`](https://github.com/x0k/svelte-jsonschema-form/commit/7cd86931078ea56a3e2e6a7b82c5c859ac778d91), [`89735c8`](https://github.com/x0k/svelte-jsonschema-form/commit/89735c84083299de1d148f5550ab18d79200ad55), [`7cd8693`](https://github.com/x0k/svelte-jsonschema-form/commit/7cd86931078ea56a3e2e6a7b82c5c859ac778d91), [`89735c8`](https://github.com/x0k/svelte-jsonschema-form/commit/89735c84083299de1d148f5550ab18d79200ad55)]:
  - @sjsf-lab/svar-theme@3.1.0
  - @sjsf-lab/shadcn-extras-theme@3.1.0
  - @sjsf/form@3.1.0
  - @sjsf/flowbite3-theme@3.1.0
  - @sjsf/skeleton4-theme@3.1.0
  - @sjsf/daisyui5-theme@3.1.0
  - @sjsf/flowbite-icons@3.1.0
  - @sjsf/skeleton3-theme@3.0.1
  - @sjsf/shadcn4-theme@3.1.0
  - theme-testing@1.0.17
  - @sjsf/lucide-icons@3.1.0
  - @sjsf/moving-icons@3.1.0
  - @sjsf/basic-theme@3.1.0
  - @sjsf/radix-icons@3.1.0
  - @sjsf/sveltekit@3.1.0
  - @sjsf/schemasafe-validator@3.1.0
  - @sjsf/cfworker-validator@3.1.0
  - @sjsf/ajv8-validator@3.1.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/valibot-validator@3.1.0
  - @sjsf/zod4-validator@3.1.0

## 1.9.3

### Patch Changes

- Updated dependencies [[`11f25e8`](https://github.com/x0k/svelte-jsonschema-form/commit/11f25e8283e55cde61caa511f45caa8f81bcf062)]:
  - @sjsf/form@3.0.3
  - @sjsf-lab/shadcn-extras-theme@3.0.0
  - @sjsf-lab/svar-theme@3.0.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.0
  - @sjsf/ajv8-validator@3.0.3
  - @sjsf/basic-theme@3.0.3
  - @sjsf/cfworker-validator@3.0.3
  - @sjsf/daisyui5-theme@3.0.3
  - @sjsf/flowbite-icons@3.0.3
  - @sjsf/flowbite3-theme@3.0.3
  - @sjsf/lucide-icons@3.0.3
  - @sjsf/moving-icons@3.0.3
  - @sjsf/radix-icons@3.0.3
  - @sjsf/schemasafe-validator@3.0.3
  - @sjsf/shadcn4-theme@3.0.3
  - @sjsf/skeleton4-theme@3.0.3
  - @sjsf/sveltekit@3.0.3
  - theme-testing@1.0.16
  - @sjsf/valibot-validator@3.0.3
  - @sjsf/zod4-validator@3.0.3

## 1.9.2

### Patch Changes

- Fix programmatic control demo styles ([`a80cf89`](https://github.com/x0k/svelte-jsonschema-form/commit/a80cf8944b4ca3aba2117ba7c55c1de67c0f8a11))

- Updated dependencies [[`265fb7d`](https://github.com/x0k/svelte-jsonschema-form/commit/265fb7ded832451d7e978efa749280273778ed8c), [`5ae35dc`](https://github.com/x0k/svelte-jsonschema-form/commit/5ae35dc223ea5aba3c8f14800da4ed485086d055), [`f83461b`](https://github.com/x0k/svelte-jsonschema-form/commit/f83461b344b15e8881e869dc5423c973c8be0e9e), [`edd4a28`](https://github.com/x0k/svelte-jsonschema-form/commit/edd4a28b855c06f800e24d6674962b876e3af77c)]:
  - @sjsf/form@3.0.2
  - @sjsf/lucide-icons@3.0.2
  - @sjsf-lab/shadcn-extras-theme@3.0.0
  - @sjsf-lab/svar-theme@3.0.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.0
  - @sjsf/ajv8-validator@3.0.2
  - @sjsf/basic-theme@3.0.2
  - @sjsf/cfworker-validator@3.0.2
  - @sjsf/daisyui5-theme@3.0.2
  - @sjsf/flowbite-icons@3.0.2
  - @sjsf/flowbite3-theme@3.0.2
  - @sjsf/moving-icons@3.0.2
  - @sjsf/radix-icons@3.0.2
  - @sjsf/schemasafe-validator@3.0.2
  - @sjsf/shadcn4-theme@3.0.2
  - @sjsf/skeleton4-theme@3.0.2
  - @sjsf/sveltekit@3.0.2
  - theme-testing@1.0.15
  - @sjsf/valibot-validator@3.0.2
  - @sjsf/zod4-validator@3.0.2

## 1.9.1

### Patch Changes

- Use correct ID builders for SvelteKit examples ([#243](https://github.com/x0k/svelte-jsonschema-form/pull/243))

- Update validator code blocks ([#244](https://github.com/x0k/svelte-jsonschema-form/pull/244))

- Restore SvelteKit server advanced API code block ([#245](https://github.com/x0k/svelte-jsonschema-form/pull/245))

- Simplify code of the main demo ([#247](https://github.com/x0k/svelte-jsonschema-form/pull/247))

- Fix peer dependencies for `shadcn-svelte` and `schadcn-svelte-extras` theme examples ([#243](https://github.com/x0k/svelte-jsonschema-form/pull/243))

- Fix link to `Form actions advanced API` section in Migration guide ([#246](https://github.com/x0k/svelte-jsonschema-form/pull/246))

- Updated dependencies [[`1b8f1a6`](https://github.com/x0k/svelte-jsonschema-form/commit/1b8f1a6a2e13fbc97ab3f9c94accc5d74344a3ce), [`1b8f1a6`](https://github.com/x0k/svelte-jsonschema-form/commit/1b8f1a6a2e13fbc97ab3f9c94accc5d74344a3ce)]:
  - @sjsf/shadcn4-theme@3.0.1
  - @sjsf/form@3.0.1
  - @sjsf-lab/shadcn-extras-theme@3.0.0
  - @sjsf-lab/svar-theme@3.0.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.0
  - @sjsf/ajv8-validator@3.0.1
  - @sjsf/basic-theme@3.0.1
  - @sjsf/cfworker-validator@3.0.1
  - @sjsf/daisyui5-theme@3.0.1
  - @sjsf/flowbite-icons@3.0.1
  - @sjsf/flowbite3-theme@3.0.1
  - @sjsf/lucide-icons@3.0.1
  - @sjsf/moving-icons@3.0.1
  - @sjsf/radix-icons@3.0.1
  - @sjsf/schemasafe-validator@3.0.1
  - @sjsf/skeleton4-theme@3.0.1
  - @sjsf/sveltekit@3.0.1
  - theme-testing@1.0.14
  - @sjsf/valibot-validator@3.0.1
  - @sjsf/zod4-validator@3.0.1

## 1.9.0

### Minor Changes

- 407004a: Add `internals` section
- dda4b05: Add information about `IdBuilder`
- f7ace8b: Add v3 migration guide
- edad555: Add `File handling` guide
- a858d86: Add `Supported validation events` block on all theme pages

### Patch Changes

- 10e08e3: Update documentation and examples to integrate new `createFormMerger` and `createValidator` options
- Updated dependencies [3b3b858]
- Updated dependencies [c3a3bcd]
- Updated dependencies [0201f5e]
- Updated dependencies [6e2bdc5]
- Updated dependencies [de99d04]
- Updated dependencies [40e924f]
- Updated dependencies [b9647e0]
- Updated dependencies [b735108]
- Updated dependencies [37e4bea]
- Updated dependencies [5b88676]
- Updated dependencies [fb04cdd]
- Updated dependencies [c303125]
- Updated dependencies [821f4dc]
- Updated dependencies [0f8622e]
- Updated dependencies [c4fb2b2]
- Updated dependencies [1f0051f]
- Updated dependencies [a831f47]
- Updated dependencies [2f8e90d]
- Updated dependencies [51997f5]
- Updated dependencies [4218c7c]
- Updated dependencies [75f3134]
- Updated dependencies [181c3ce]
- Updated dependencies [f90e630]
- Updated dependencies [f12c278]
- Updated dependencies [db92385]
- Updated dependencies [880f9b4]
- Updated dependencies [d2ac64f]
- Updated dependencies [00a9abc]
- Updated dependencies [8d4b2c2]
- Updated dependencies [e572db6]
- Updated dependencies [d315e2b]
- Updated dependencies [130ab89]
- Updated dependencies [ae6aae3]
- Updated dependencies [b649510]
- Updated dependencies [45ee96d]
- Updated dependencies [390b77e]
- Updated dependencies [db2518b]
- Updated dependencies [d54be5e]
- Updated dependencies [049e038]
- Updated dependencies [2c1922a]
- Updated dependencies [cffd71e]
- Updated dependencies [1c46d22]
- Updated dependencies [bc7b50b]
- Updated dependencies [65f4343]
- Updated dependencies [37bf709]
- Updated dependencies [6f20102]
- Updated dependencies [836d10f]
- Updated dependencies [fc337f6]
- Updated dependencies [e4b9c77]
- Updated dependencies [df89d87]
- Updated dependencies [b45ec25]
- Updated dependencies [5284bc9]
- Updated dependencies [3c90ec2]
- Updated dependencies [5b62088]
- Updated dependencies [f12c278]
- Updated dependencies [ebc3038]
- Updated dependencies [ede8159]
- Updated dependencies [c204d6e]
- Updated dependencies [f06e616]
- Updated dependencies [e07b994]
- Updated dependencies [d8e8922]
- Updated dependencies [6c35e23]
- Updated dependencies [2bf6e64]
- Updated dependencies [80201e6]
- Updated dependencies [0201f5e]
- Updated dependencies [ebbebbd]
- Updated dependencies [f118bb5]
- Updated dependencies [f10f35b]
- Updated dependencies [89f3ae2]
- Updated dependencies [2b810e7]
- Updated dependencies [4cc459b]
- Updated dependencies [3653592]
- Updated dependencies [aa9c798]
- Updated dependencies [fd40b74]
- Updated dependencies [3fca555]
- Updated dependencies [8c389f5]
- Updated dependencies [12255b9]
- Updated dependencies [ca11ecb]
- Updated dependencies [6b764dc]
- Updated dependencies [8559a74]
- Updated dependencies [0201f5e]
- Updated dependencies [0d4ed61]
- Updated dependencies [f261cb8]
- Updated dependencies [cd90f2e]
- Updated dependencies [e84b626]
- Updated dependencies [d60f113]
- Updated dependencies [6bcbb70]
- Updated dependencies [aa34020]
- Updated dependencies [fd8c137]
- Updated dependencies [c61528a]
- Updated dependencies [a42eafe]
- Updated dependencies [f60ae1f]
- Updated dependencies [ad86d61]
- Updated dependencies [2b810e7]
- Updated dependencies [058d06e]
- Updated dependencies [ed0a797]
- Updated dependencies [b5a5c86]
- Updated dependencies [2109e98]
- Updated dependencies [8c787f2]
- Updated dependencies [87330b2]
- Updated dependencies [3ac49c9]
- Updated dependencies [9ce5646]
- Updated dependencies [95fd46c]
- Updated dependencies [5c7088e]
- Updated dependencies [c963ca3]
- Updated dependencies [763c998]
- Updated dependencies [24aa0a2]
- Updated dependencies [3dd688b]
- Updated dependencies [b2d6ac6]
- Updated dependencies [31b054b]
- Updated dependencies [16b68d7]
- Updated dependencies [35dd9a4]
- Updated dependencies [3100b4d]
- Updated dependencies [4bcb241]
  - @sjsf/sveltekit@3.0.0
  - @sjsf/form@3.0.0
  - @sjsf/flowbite3-theme@3.0.0
  - @sjsf/skeleton3-theme@3.0.0
  - @sjsf/daisyui5-theme@3.0.0
  - @sjsf/shadcn4-theme@3.0.0
  - @sjsf/basic-theme@3.0.0
  - @sjsf/zod4-validator@3.0.0
  - @sjsf-lab/shadcn-extras-theme@3.0.0
  - @sjsf/flowbite-theme@3.0.0
  - @sjsf/daisyui-theme@3.0.0
  - @sjsf/shadcn-theme@3.0.0
  - @sjsf/schemasafe-validator@3.0.0
  - @sjsf/ajv8-validator@3.0.0
  - @sjsf/valibot-validator@3.0.0
  - @sjsf/flowbite-icons@3.0.0
  - @sjsf-lab/svar-theme@3.0.0
  - @sjsf/skeleton4-theme@3.0.0
  - @sjsf/moving-icons@3.0.0
  - @sjsf/cfworker-validator@3.0.0
  - @sjsf/lucide-icons@3.0.0
  - @sjsf/radix-icons@3.0.0
  - theme-testing@1.0.13

## 1.9.0-next.12

### Patch Changes

- Updated dependencies [[`1f0051f`](https://github.com/x0k/svelte-jsonschema-form/commit/1f0051fe1ddf1ddb60c8ac2e03eaf3131bb6242a), [`2c1922a`](https://github.com/x0k/svelte-jsonschema-form/commit/2c1922a8f9e57137cffed7b4e53d6e072b451045), [`e4b9c77`](https://github.com/x0k/svelte-jsonschema-form/commit/e4b9c7756375c5a72be5d57189680644bfa95fac), [`5c7088e`](https://github.com/x0k/svelte-jsonschema-form/commit/5c7088e7d5113a7c25bdecb96fbe88a72cb89781), [`3dd688b`](https://github.com/x0k/svelte-jsonschema-form/commit/3dd688b85b0a3069cd106edcad1956f9667a4f57)]:
  - @sjsf/sveltekit@3.0.0-next.12
  - @sjsf/form@3.0.0-next.12
  - @sjsf/flowbite-theme@3.0.0-next.12
  - @sjsf/daisyui-theme@3.0.0-next.12
  - @sjsf/shadcn-theme@3.0.0-next.12
  - @sjsf/skeleton4-theme@3.0.0-next.12
  - @sjsf/skeleton3-theme@3.0.0-next.12
  - @sjsf/ajv8-validator@3.0.0-next.12
  - @sjsf/basic-theme@3.0.0-next.12
  - @sjsf/cfworker-validator@3.0.0-next.12
  - @sjsf/daisyui5-theme@3.0.0-next.12
  - @sjsf/flowbite-icons@3.0.0-next.12
  - @sjsf/flowbite3-theme@3.0.0-next.12
  - @sjsf/lucide-icons@3.0.0-next.12
  - @sjsf/moving-icons@3.0.0-next.12
  - @sjsf/radix-icons@3.0.0-next.12
  - @sjsf/schemasafe-validator@3.0.0-next.12
  - @sjsf/shadcn4-theme@3.0.0-next.12
  - theme-testing@1.0.13-next.12
  - @sjsf/valibot-validator@3.0.0-next.12
  - @sjsf/zod4-validator@3.0.0-next.12

## 1.9.0-next.11

### Patch Changes

- Updated dependencies [[`821f4dc`](https://github.com/x0k/svelte-jsonschema-form/commit/821f4dcfead86869b066551cf500b07a0114ad4b), [`6b764dc`](https://github.com/x0k/svelte-jsonschema-form/commit/6b764dced626e41294cc2cdd3196ad436282a349)]:
  - @sjsf/sveltekit@3.0.0-next.11
  - @sjsf/ajv8-validator@3.0.0-next.11
  - @sjsf/basic-theme@3.0.0-next.11
  - @sjsf/cfworker-validator@3.0.0-next.11
  - @sjsf/daisyui5-theme@3.0.0-next.11
  - @sjsf/flowbite-icons@3.0.0-next.11
  - @sjsf/flowbite3-theme@3.0.0-next.11
  - @sjsf/form@3.0.0-next.11
  - @sjsf/lucide-icons@3.0.0-next.11
  - @sjsf/moving-icons@3.0.0-next.11
  - @sjsf/radix-icons@3.0.0-next.11
  - @sjsf/schemasafe-validator@3.0.0-next.11
  - @sjsf/shadcn4-theme@3.0.0-next.11
  - @sjsf/skeleton3-theme@3.0.0-next.11
  - @sjsf/valibot-validator@3.0.0-next.11
  - @sjsf/zod4-validator@3.0.0-next.11
  - theme-testing@1.0.13-next.11

## 1.9.0-next.10

### Patch Changes

- Updated dependencies [[`c303125`](https://github.com/x0k/svelte-jsonschema-form/commit/c3031258573093284c1f0d99cd7a369b8f454834), [`ed0a797`](https://github.com/x0k/svelte-jsonschema-form/commit/ed0a79737c2e02d202e4392923a8d010d3f24dc6), [`b5a5c86`](https://github.com/x0k/svelte-jsonschema-form/commit/b5a5c86705bdc0c26384b2ac4aa76f4de2fca54d)]:
  - @sjsf/form@3.0.0-next.10
  - @sjsf/ajv8-validator@3.0.0-next.10
  - @sjsf/basic-theme@3.0.0-next.10
  - @sjsf/cfworker-validator@3.0.0-next.10
  - @sjsf/daisyui5-theme@3.0.0-next.10
  - @sjsf/flowbite-icons@3.0.0-next.10
  - @sjsf/flowbite3-theme@3.0.0-next.10
  - @sjsf/lucide-icons@3.0.0-next.10
  - @sjsf/moving-icons@3.0.0-next.10
  - @sjsf/radix-icons@3.0.0-next.10
  - @sjsf/schemasafe-validator@3.0.0-next.10
  - @sjsf/shadcn4-theme@3.0.0-next.10
  - @sjsf/skeleton3-theme@3.0.0-next.10
  - @sjsf/sveltekit@3.0.0-next.10
  - theme-testing@1.0.13-next.10
  - @sjsf/valibot-validator@3.0.0-next.10
  - @sjsf/zod4-validator@3.0.0-next.10

## 1.9.0-next.9

### Patch Changes

- Updated dependencies [[`880f9b4`](https://github.com/x0k/svelte-jsonschema-form/commit/880f9b4036a79a352c8d39ae7c09e4c0c5a2dc05), [`d2ac64f`](https://github.com/x0k/svelte-jsonschema-form/commit/d2ac64f268e88b15f436db5e6139c783fbbb1011), [`ebc3038`](https://github.com/x0k/svelte-jsonschema-form/commit/ebc303805d521ce03ecde95888f1f659dbe3e9e8)]:
  - @sjsf/form@3.0.0-next.9
  - @sjsf/ajv8-validator@3.0.0-next.9
  - @sjsf/basic-theme@3.0.0-next.9
  - @sjsf/cfworker-validator@3.0.0-next.9
  - @sjsf/daisyui5-theme@3.0.0-next.9
  - @sjsf/flowbite-icons@3.0.0-next.9
  - @sjsf/flowbite3-theme@3.0.0-next.9
  - @sjsf/lucide-icons@3.0.0-next.9
  - @sjsf/moving-icons@3.0.0-next.9
  - @sjsf/radix-icons@3.0.0-next.9
  - @sjsf/schemasafe-validator@3.0.0-next.9
  - @sjsf/shadcn4-theme@3.0.0-next.9
  - @sjsf/skeleton3-theme@3.0.0-next.9
  - @sjsf/sveltekit@3.0.0-next.9
  - theme-testing@1.0.13-next.9
  - @sjsf/valibot-validator@3.0.0-next.9
  - @sjsf/zod4-validator@3.0.0-next.9

## 1.9.0-next.8

### Patch Changes

- Updated dependencies [[`37e4bea`](https://github.com/x0k/svelte-jsonschema-form/commit/37e4bead300296df2c1d87e1fb9d154a2c826cb4), [`8c787f2`](https://github.com/x0k/svelte-jsonschema-form/commit/8c787f28b7757ea0e2994805f5c31713a591e611), [`763c998`](https://github.com/x0k/svelte-jsonschema-form/commit/763c998cb2e3848baf211d5d13c30b6e93e9dc9e)]:
  - @sjsf/form@3.0.0-next.8
  - @sjsf/ajv8-validator@3.0.0-next.8
  - @sjsf/basic-theme@3.0.0-next.8
  - @sjsf/cfworker-validator@3.0.0-next.8
  - @sjsf/daisyui5-theme@3.0.0-next.8
  - @sjsf/flowbite-icons@3.0.0-next.8
  - @sjsf/flowbite3-theme@3.0.0-next.8
  - @sjsf/lucide-icons@3.0.0-next.8
  - @sjsf/moving-icons@3.0.0-next.8
  - @sjsf/radix-icons@3.0.0-next.8
  - @sjsf/schemasafe-validator@3.0.0-next.8
  - @sjsf/shadcn4-theme@3.0.0-next.8
  - @sjsf/skeleton3-theme@3.0.0-next.8
  - @sjsf/sveltekit@3.0.0-next.8
  - theme-testing@1.0.13-next.8
  - @sjsf/valibot-validator@3.0.0-next.8
  - @sjsf/zod4-validator@3.0.0-next.8

## 1.9.0-next.7

### Patch Changes

- Updated dependencies [[`3b3b858`](https://github.com/x0k/svelte-jsonschema-form/commit/3b3b8586f882fec9d4fbc1bd9f1784a1b16a0252), [`c3a3bcd`](https://github.com/x0k/svelte-jsonschema-form/commit/c3a3bcdbe7c07674b139023b36bf2e648f892ae7), [`0f8622e`](https://github.com/x0k/svelte-jsonschema-form/commit/0f8622e6463d33f7a9d1e2ff9cf5ca9a8fd7f771), [`a831f47`](https://github.com/x0k/svelte-jsonschema-form/commit/a831f4757c1db1264ef8f6212f77035382fe67a3), [`f90e630`](https://github.com/x0k/svelte-jsonschema-form/commit/f90e6309f9015533a74b95eec3c31c1eb5da62ab), [`db92385`](https://github.com/x0k/svelte-jsonschema-form/commit/db92385c62cc2b45c7b9fc625d82cc1af684c6fc), [`d315e2b`](https://github.com/x0k/svelte-jsonschema-form/commit/d315e2b0de3e60b022277e10c918ede65662a672), [`130ab89`](https://github.com/x0k/svelte-jsonschema-form/commit/130ab89c8d3695b5ee29634a379992500edbbb7f), [`45ee96d`](https://github.com/x0k/svelte-jsonschema-form/commit/45ee96dbe675cb79112a3ff14a83225e7b5ada52), [`049e038`](https://github.com/x0k/svelte-jsonschema-form/commit/049e03872aff5cd97ac3a268a95f85a9181ef4ce), [`1c46d22`](https://github.com/x0k/svelte-jsonschema-form/commit/1c46d22c5a733fad4e711bd91664b12e7bbcfc8a), [`bc7b50b`](https://github.com/x0k/svelte-jsonschema-form/commit/bc7b50b55b4531253f1610c7b7e8832554979810), [`ede8159`](https://github.com/x0k/svelte-jsonschema-form/commit/ede8159dfc9b8458b7c608a0fb31e09ea078bdd0), [`c204d6e`](https://github.com/x0k/svelte-jsonschema-form/commit/c204d6e6d14276976b0b1e99d97d47ec83e8103c), [`80201e6`](https://github.com/x0k/svelte-jsonschema-form/commit/80201e64738886a262903946c473cec030c6e8b5), [`ebbebbd`](https://github.com/x0k/svelte-jsonschema-form/commit/ebbebbd52c45493c648dd6f29554a7bffe22ba11), [`f118bb5`](https://github.com/x0k/svelte-jsonschema-form/commit/f118bb5641a4f255feccb42f85e3bcb1707fe2b3), [`89f3ae2`](https://github.com/x0k/svelte-jsonschema-form/commit/89f3ae271bbdd8a30f79464dc4162199be983023), [`fd40b74`](https://github.com/x0k/svelte-jsonschema-form/commit/fd40b7400e399cff7a01ba7e0d2a8580f989dc0b), [`8c389f5`](https://github.com/x0k/svelte-jsonschema-form/commit/8c389f5293ad404509303c4866815431ee8e6e72), [`12255b9`](https://github.com/x0k/svelte-jsonschema-form/commit/12255b969c57352a933475831a97882f6a382f9e), [`8559a74`](https://github.com/x0k/svelte-jsonschema-form/commit/8559a747a88bc7617625cb167f321b283a0fdb86), [`c61528a`](https://github.com/x0k/svelte-jsonschema-form/commit/c61528a333581ef36f911be654c380353e7f5f51), [`058d06e`](https://github.com/x0k/svelte-jsonschema-form/commit/058d06e06e4b78e2a908e67ccd3b89fc20a751ad), [`24aa0a2`](https://github.com/x0k/svelte-jsonschema-form/commit/24aa0a2502ebd353b02d2bd93246e118bc93c81a), [`35dd9a4`](https://github.com/x0k/svelte-jsonschema-form/commit/35dd9a4760a31fe07895e63eae4479a42f433acc), [`4bcb241`](https://github.com/x0k/svelte-jsonschema-form/commit/4bcb2415b782ec85fab89ec86eeaca2480a95301)]:
  - @sjsf/sveltekit@3.0.0-next.7
  - @sjsf/form@3.0.0-next.7
  - @sjsf/flowbite3-theme@3.0.0-next.7
  - @sjsf/skeleton3-theme@3.0.0-next.7
  - @sjsf/daisyui5-theme@3.0.0-next.7
  - @sjsf/shadcn4-theme@3.0.0-next.7
  - @sjsf/schemasafe-validator@3.0.0-next.7
  - @sjsf/ajv8-validator@3.0.0-next.7
  - @sjsf/basic-theme@3.0.0-next.7
  - @sjsf/cfworker-validator@3.0.0-next.7
  - @sjsf/flowbite-icons@3.0.0-next.7
  - @sjsf/lucide-icons@3.0.0-next.7
  - @sjsf/moving-icons@3.0.0-next.7
  - @sjsf/radix-icons@3.0.0-next.7
  - theme-testing@1.0.13-next.7
  - @sjsf/valibot-validator@3.0.0-next.7
  - @sjsf/zod4-validator@3.0.0-next.7

## 1.9.0-next.6

### Patch Changes

- Updated dependencies [[`b735108`](https://github.com/x0k/svelte-jsonschema-form/commit/b735108aa2b29ebe2db824a92364a478644e9780)]:
  - @sjsf/form@3.0.0-next.6
  - @sjsf/ajv8-validator@3.0.0-next.6
  - @sjsf/basic-theme@3.0.0-next.6
  - @sjsf/cfworker-validator@3.0.0-next.6
  - @sjsf/daisyui5-theme@3.0.0-next.6
  - @sjsf/flowbite-icons@3.0.0-next.6
  - @sjsf/flowbite3-theme@3.0.0-next.6
  - @sjsf/lucide-icons@3.0.0-next.6
  - @sjsf/moving-icons@3.0.0-next.6
  - @sjsf/radix-icons@3.0.0-next.6
  - @sjsf/schemasafe-validator@3.0.0-next.6
  - @sjsf/shadcn4-theme@3.0.0-next.6
  - @sjsf/skeleton3-theme@3.0.0-next.6
  - @sjsf/sveltekit@3.0.0-next.6
  - theme-testing@1.0.13-next.6
  - @sjsf/valibot-validator@3.0.0-next.6
  - @sjsf/zod4-validator@3.0.0-next.6

## 1.9.0-next.5

### Minor Changes

- Add information about `IdBuilder` ([#205](https://github.com/x0k/svelte-jsonschema-form/pull/205))

### Patch Changes

- Updated dependencies [[`6e2bdc5`](https://github.com/x0k/svelte-jsonschema-form/commit/6e2bdc5af2bd726d04aca65698012607472cf32f), [`fb04cdd`](https://github.com/x0k/svelte-jsonschema-form/commit/fb04cddf6835196935c85ecfeca1f6bb5918a119), [`2f8e90d`](https://github.com/x0k/svelte-jsonschema-form/commit/2f8e90ddd47ecb5c7b84504c2a190dc0e9761e29), [`00a9abc`](https://github.com/x0k/svelte-jsonschema-form/commit/00a9abc51b99e280175852adb4cbd2ed0bd6cb94), [`b45ec25`](https://github.com/x0k/svelte-jsonschema-form/commit/b45ec258802922ec9e91e83b974ec2407db7712a), [`5284bc9`](https://github.com/x0k/svelte-jsonschema-form/commit/5284bc90d1a9b61e480b9f94304eec443e97788b), [`5b62088`](https://github.com/x0k/svelte-jsonschema-form/commit/5b6208829ad456ab65e2303623536da74934d004), [`f06e616`](https://github.com/x0k/svelte-jsonschema-form/commit/f06e6167c9acb209dc4cfdb716c98498f48e51ef), [`f10f35b`](https://github.com/x0k/svelte-jsonschema-form/commit/f10f35bda2a2763f308249b995f008ef32cc54f7), [`aa9c798`](https://github.com/x0k/svelte-jsonschema-form/commit/aa9c798acc0ffdaaba6f0c722582ca05b0477b84), [`e84b626`](https://github.com/x0k/svelte-jsonschema-form/commit/e84b6262d58a897f9416b03cecad8057789a8f95)]:
  - @sjsf/form@3.0.0-next.5
  - @sjsf/sveltekit@3.0.0-next.5
  - @sjsf/valibot-validator@3.0.0-next.5
  - @sjsf/zod4-validator@3.0.0-next.5
  - @sjsf/skeleton3-theme@3.0.0-next.5
  - @sjsf/ajv8-validator@3.0.0-next.5
  - @sjsf/basic-theme@3.0.0-next.5
  - @sjsf/cfworker-validator@3.0.0-next.5
  - @sjsf/daisyui5-theme@3.0.0-next.5
  - @sjsf/flowbite-icons@3.0.0-next.5
  - @sjsf/flowbite3-theme@3.0.0-next.5
  - @sjsf/lucide-icons@3.0.0-next.5
  - @sjsf/moving-icons@3.0.0-next.5
  - @sjsf/radix-icons@3.0.0-next.5
  - @sjsf/schemasafe-validator@3.0.0-next.5
  - @sjsf/shadcn4-theme@3.0.0-next.5
  - theme-testing@1.0.13-next.5

## 1.9.0-next.4

### Patch Changes

- Updated dependencies [[`ca11ecb`](https://github.com/x0k/svelte-jsonschema-form/commit/ca11ecbc71f18ce0c043e8a55a34a4b4b5010c67), [`cd90f2e`](https://github.com/x0k/svelte-jsonschema-form/commit/cd90f2e005d68676c2e4d795c1fa5d491f489f58)]:
  - @sjsf/form@3.0.0-next.4
  - @sjsf/skeleton3-theme@3.0.0-next.4
  - @sjsf/ajv8-validator@3.0.0-next.4
  - @sjsf/basic-theme@3.0.0-next.4
  - @sjsf/cfworker-validator@3.0.0-next.4
  - @sjsf/daisyui5-theme@3.0.0-next.4
  - @sjsf/flowbite-icons@3.0.0-next.4
  - @sjsf/flowbite3-theme@3.0.0-next.4
  - @sjsf/lucide-icons@3.0.0-next.4
  - @sjsf/moving-icons@3.0.0-next.4
  - @sjsf/radix-icons@3.0.0-next.4
  - @sjsf/schemasafe-validator@3.0.0-next.4
  - @sjsf/shadcn4-theme@3.0.0-next.4
  - @sjsf/sveltekit@3.0.0-next.4
  - testing@1.0.13-next.4
  - @sjsf/valibot-validator@3.0.0-next.4
  - @sjsf/zod4-validator@3.0.0-next.4

## 1.9.0-next.3

### Patch Changes

- Updated dependencies [[`d60f113`](https://github.com/x0k/svelte-jsonschema-form/commit/d60f1131132613571b2ce3bd1fcf70ef24aae1a4), [`a42eafe`](https://github.com/x0k/svelte-jsonschema-form/commit/a42eafe46cc3e51cd7930ac386d87186d336b2a2)]:
  - @sjsf/form@3.0.0-next.3
  - @sjsf/sveltekit@3.0.0-next.3
  - @sjsf/ajv8-validator@3.0.0-next.3
  - @sjsf/basic-theme@3.0.0-next.3
  - @sjsf/cfworker-validator@3.0.0-next.3
  - @sjsf/daisyui5-theme@3.0.0-next.3
  - @sjsf/flowbite-icons@3.0.0-next.3
  - @sjsf/flowbite3-theme@3.0.0-next.3
  - @sjsf/lucide-icons@3.0.0-next.3
  - @sjsf/moving-icons@3.0.0-next.3
  - @sjsf/radix-icons@3.0.0-next.3
  - @sjsf/schemasafe-validator@3.0.0-next.3
  - @sjsf/shadcn4-theme@3.0.0-next.3
  - @sjsf/skeleton3-theme@3.0.0-next.3
  - testing@1.0.13-next.3
  - @sjsf/valibot-validator@3.0.0-next.3
  - @sjsf/zod4-validator@3.0.0-next.3

## 1.9.0-next.2

### Minor Changes

- Add `Supported validation events` block on all theme pages ([#202](https://github.com/x0k/svelte-jsonschema-form/pull/202))

### Patch Changes

- Updated dependencies [[`0201f5e`](https://github.com/x0k/svelte-jsonschema-form/commit/0201f5e8d0574103eb0f5dd0bfa97d2648706166), [`c4fb2b2`](https://github.com/x0k/svelte-jsonschema-form/commit/c4fb2b2f95470e78bda46436b86d27861ca555b9), [`51997f5`](https://github.com/x0k/svelte-jsonschema-form/commit/51997f535b192d68fba514a993759489b2974ed4), [`4218c7c`](https://github.com/x0k/svelte-jsonschema-form/commit/4218c7c6b211214d57b30822e430aa4fbfe1fc15), [`75f3134`](https://github.com/x0k/svelte-jsonschema-form/commit/75f3134829181eb51eeccc84a6226d627ecdfda7), [`181c3ce`](https://github.com/x0k/svelte-jsonschema-form/commit/181c3ce45c6897a0fffc6c73d0ed2db838dc83c1), [`ae6aae3`](https://github.com/x0k/svelte-jsonschema-form/commit/ae6aae3f13d6aebf13c218f474399ec1d53f74fa), [`390b77e`](https://github.com/x0k/svelte-jsonschema-form/commit/390b77ed55a673ba6025239b01861563a45dd5e2), [`db2518b`](https://github.com/x0k/svelte-jsonschema-form/commit/db2518bef264d2bc81a3fdcdd545f662ea9c0a1e), [`d54be5e`](https://github.com/x0k/svelte-jsonschema-form/commit/d54be5ea044267f299d50703f47be3c22011cf71), [`cffd71e`](https://github.com/x0k/svelte-jsonschema-form/commit/cffd71e578dcb46c06725b2c65c12672c7967634), [`37bf709`](https://github.com/x0k/svelte-jsonschema-form/commit/37bf709e1852d8074ee129a86b1fc18b4a5c8cc7), [`3c90ec2`](https://github.com/x0k/svelte-jsonschema-form/commit/3c90ec22f934f28862c6515987e367c3078e21d8), [`0201f5e`](https://github.com/x0k/svelte-jsonschema-form/commit/0201f5e8d0574103eb0f5dd0bfa97d2648706166), [`0201f5e`](https://github.com/x0k/svelte-jsonschema-form/commit/0201f5e8d0574103eb0f5dd0bfa97d2648706166), [`0d4ed61`](https://github.com/x0k/svelte-jsonschema-form/commit/0d4ed618417760c0403372a5aef6808635f027d7), [`3ac49c9`](https://github.com/x0k/svelte-jsonschema-form/commit/3ac49c954675ded403ac1a25e2dd4782fc223600), [`3100b4d`](https://github.com/x0k/svelte-jsonschema-form/commit/3100b4d109798494a157a453f46c0e1cf2d746ae)]:
  - @sjsf/form@3.0.0-next.2
  - @sjsf/shadcn4-theme@3.0.0-next.2
  - @sjsf/flowbite3-theme@3.0.0-next.2
  - @sjsf/skeleton3-theme@3.0.0-next.2
  - @sjsf/daisyui5-theme@3.0.0-next.2
  - @sjsf/basic-theme@3.0.0-next.2
  - @sjsf/sveltekit@3.0.0-next.2
  - @sjsf/ajv8-validator@3.0.0-next.2
  - @sjsf/cfworker-validator@3.0.0-next.2
  - @sjsf/flowbite-icons@3.0.0-next.2
  - @sjsf/lucide-icons@3.0.0-next.2
  - @sjsf/moving-icons@3.0.0-next.2
  - @sjsf/radix-icons@3.0.0-next.2
  - @sjsf/schemasafe-validator@3.0.0-next.2
  - testing@1.0.13-next.2
  - @sjsf/valibot-validator@3.0.0-next.2
  - @sjsf/zod4-validator@3.0.0-next.2

## 1.9.0-next.1

### Minor Changes

- Add `File handling` guide ([#200](https://github.com/x0k/svelte-jsonschema-form/pull/200))

### Patch Changes

- Updated dependencies [[`40e924f`](https://github.com/x0k/svelte-jsonschema-form/commit/40e924fb2e50844df81722718a2c0b885017b279), [`b649510`](https://github.com/x0k/svelte-jsonschema-form/commit/b649510948cb89d62568e2624bd008a30832c6b2), [`65f4343`](https://github.com/x0k/svelte-jsonschema-form/commit/65f4343fd0323a6189cfa5983b5fc93a3ed2ef51), [`836d10f`](https://github.com/x0k/svelte-jsonschema-form/commit/836d10f77ff60fe962bba70593811ce07f7c3df3), [`3fca555`](https://github.com/x0k/svelte-jsonschema-form/commit/3fca555123de0e0f8fbf51718471134dc89b6248), [`f261cb8`](https://github.com/x0k/svelte-jsonschema-form/commit/f261cb8147726d31ae5a469d11cbaf8ad5efa49e), [`f60ae1f`](https://github.com/x0k/svelte-jsonschema-form/commit/f60ae1f63416e9b4464f3ba1d09bfe1351003c4e), [`ad86d61`](https://github.com/x0k/svelte-jsonschema-form/commit/ad86d619f0f6e9636f8b364d7126fb614fe2669a), [`b2d6ac6`](https://github.com/x0k/svelte-jsonschema-form/commit/b2d6ac6157988590c3ec833e49e8c122eaf3fc25)]:
  - @sjsf/flowbite3-theme@3.0.0-next.1
  - @sjsf/skeleton3-theme@3.0.0-next.1
  - @sjsf/daisyui5-theme@3.0.0-next.1
  - @sjsf/shadcn4-theme@3.0.0-next.1
  - @sjsf/basic-theme@3.0.0-next.1
  - @sjsf/form@3.0.0-next.1
  - @sjsf/sveltekit@3.0.0-next.1
  - @sjsf/ajv8-validator@3.0.0-next.1
  - @sjsf/cfworker-validator@3.0.0-next.1
  - @sjsf/flowbite-icons@3.0.0-next.1
  - @sjsf/lucide-icons@3.0.0-next.1
  - @sjsf/moving-icons@3.0.0-next.1
  - @sjsf/radix-icons@3.0.0-next.1
  - @sjsf/schemasafe-validator@3.0.0-next.1
  - testing@1.0.13-next.1
  - @sjsf/valibot-validator@3.0.0-next.1
  - @sjsf/zod4-validator@3.0.0-next.1

## 1.9.0-next.0

### Minor Changes

- Add `internals` section ([#197](https://github.com/x0k/svelte-jsonschema-form/pull/197))

- Add v3 migration guide ([#199](https://github.com/x0k/svelte-jsonschema-form/pull/199))

### Patch Changes

- Update documentation and examples to integrate new `createFormMerger` and `createValidator` options ([#177](https://github.com/x0k/svelte-jsonschema-form/pull/177))

- Updated dependencies [[`b9647e0`](https://github.com/x0k/svelte-jsonschema-form/commit/b9647e04d524c10fb9b840b60db58c413c8a86aa), [`5b88676`](https://github.com/x0k/svelte-jsonschema-form/commit/5b886769563ab3ea7cc044fb312b6616baa77622), [`f12c278`](https://github.com/x0k/svelte-jsonschema-form/commit/f12c2787794665715697c19da5b2a255f87aa1f5), [`8d4b2c2`](https://github.com/x0k/svelte-jsonschema-form/commit/8d4b2c2d9c524a34fcc472594d654db5fa75d0c6), [`fc337f6`](https://github.com/x0k/svelte-jsonschema-form/commit/fc337f6affd65002cf11661a001318e342886803), [`df89d87`](https://github.com/x0k/svelte-jsonschema-form/commit/df89d87ebaa17f3a0ceba8b00a3e6fed6a77934f), [`f12c278`](https://github.com/x0k/svelte-jsonschema-form/commit/f12c2787794665715697c19da5b2a255f87aa1f5), [`2bf6e64`](https://github.com/x0k/svelte-jsonschema-form/commit/2bf6e643cfe9c0f8fcc0a17b374a9a73ec599a2e), [`2b810e7`](https://github.com/x0k/svelte-jsonschema-form/commit/2b810e742d861c05cf91a020f7ef5af43a649ec0), [`3653592`](https://github.com/x0k/svelte-jsonschema-form/commit/36535929efaec32701299c0b3fc39a99af1c1cc0), [`6bcbb70`](https://github.com/x0k/svelte-jsonschema-form/commit/6bcbb70a9abf475aff90ce00bd879a1030890d09), [`aa34020`](https://github.com/x0k/svelte-jsonschema-form/commit/aa3402024c082a715a600e4a16a9e766bf4f2da3), [`fd8c137`](https://github.com/x0k/svelte-jsonschema-form/commit/fd8c1372bee1c6bf230fc19b1c31f98d706e7a78), [`2b810e7`](https://github.com/x0k/svelte-jsonschema-form/commit/2b810e742d861c05cf91a020f7ef5af43a649ec0), [`9ce5646`](https://github.com/x0k/svelte-jsonschema-form/commit/9ce564697448f7238d77a1be5dbf094995a0a3ab), [`c963ca3`](https://github.com/x0k/svelte-jsonschema-form/commit/c963ca3aae90ffc692dce13c06345dee59ae1610), [`31b054b`](https://github.com/x0k/svelte-jsonschema-form/commit/31b054b08e47e408d1ef0d9e6da8d4330a63a72a), [`16b68d7`](https://github.com/x0k/svelte-jsonschema-form/commit/16b68d74f51740c754edced8ae77fd10c357356f)]:
  - @sjsf/form@3.0.0-next.0
  - @sjsf/zod4-validator@3.0.0-next.0
  - @sjsf/flowbite3-theme@3.0.0-next.0
  - @sjsf/schemasafe-validator@3.0.0-next.0
  - @sjsf/ajv8-validator@3.0.0-next.0
  - @sjsf/flowbite-icons@3.0.0-next.0
  - @sjsf/sveltekit@3.0.0-next.0
  - @sjsf/valibot-validator@3.0.0-next.0
  - @sjsf/moving-icons@3.0.0-next.0
  - @sjsf/basic-theme@3.0.0-next.0
  - @sjsf/cfworker-validator@3.0.0-next.0
  - @sjsf/daisyui5-theme@3.0.0-next.0
  - @sjsf/lucide-icons@3.0.0-next.0
  - @sjsf/radix-icons@3.0.0-next.0
  - @sjsf/shadcn4-theme@3.0.0-next.0
  - @sjsf/skeleton3-theme@3.0.0-next.0
  - testing@1.0.13-next.0

## 1.8.4

### Patch Changes

- Updated dependencies [[`8ef00e8`](https://github.com/x0k/svelte-jsonschema-form/commit/8ef00e87c43e55a9463eb1f87aadd46b656347c3), [`1752153`](https://github.com/x0k/svelte-jsonschema-form/commit/1752153696b020da21e7e72b136f2a4bbcfee0d0), [`745d067`](https://github.com/x0k/svelte-jsonschema-form/commit/745d067064d0be502fc8d3ce4bbeba71b0b7a6bc), [`4a3619e`](https://github.com/x0k/svelte-jsonschema-form/commit/4a3619e238edfb8f9e5cad028e01a853762f63ca), [`3c110c2`](https://github.com/x0k/svelte-jsonschema-form/commit/3c110c2ab6c419bc54fb9eac1b0a6c2089a30c50), [`def84a7`](https://github.com/x0k/svelte-jsonschema-form/commit/def84a76c5b99e23c5209587c791ac13bf7466b4)]:
  - @sjsf/sveltekit@2.4.0
  - @sjsf/form@2.4.0
  - @sjsf/ajv8-validator@2.4.0
  - @sjsf/basic-theme@2.4.0
  - @sjsf/cfworker-validator@2.4.0
  - @sjsf/daisyui-theme@2.4.0
  - @sjsf/daisyui5-theme@2.4.0
  - @sjsf/flowbite-icons@2.4.0
  - @sjsf/flowbite-theme@2.4.0
  - @sjsf/flowbite3-theme@2.4.0
  - @sjsf/lucide-icons@2.4.0
  - @sjsf/moving-icons@2.4.0
  - @sjsf/radix-icons@2.4.0
  - @sjsf/schemasafe-validator@2.4.0
  - @sjsf/shadcn-theme@2.4.0
  - @sjsf/shadcn4-theme@2.4.0
  - @sjsf/skeleton-theme@2.4.0
  - @sjsf/skeleton3-theme@2.4.0
  - testing@1.0.12
  - @sjsf/valibot-validator@2.4.0
  - @sjsf/zod-validator@2.4.0
  - @sjsf/zod4-validator@2.4.0

## 1.8.3

### Patch Changes

- Updated dependencies [[`7c7a52d`](https://github.com/x0k/svelte-jsonschema-form/commit/7c7a52def8ef5f73ed26e0d9fefd62c33912c15a), [`8772516`](https://github.com/x0k/svelte-jsonschema-form/commit/877251689dc60c91b7d2a257c3f05665d9a7ea96), [`66ca1a5`](https://github.com/x0k/svelte-jsonschema-form/commit/66ca1a5001a65fa794e8fcb6b1362c8365ff6686), [`123fc70`](https://github.com/x0k/svelte-jsonschema-form/commit/123fc70c1e7ef7ad1d045584790d48c957b6f03c), [`5f64b23`](https://github.com/x0k/svelte-jsonschema-form/commit/5f64b23a9baedba6d6df2c4933acb180a6300668), [`2c8501b`](https://github.com/x0k/svelte-jsonschema-form/commit/2c8501b59a7beef6ac20d88a2f16bdc350779183), [`b171e71`](https://github.com/x0k/svelte-jsonschema-form/commit/b171e7116617eb8d47f7f9552c5cb5235ca1a86e), [`c3a5324`](https://github.com/x0k/svelte-jsonschema-form/commit/c3a5324dc67b3ad4b9b0f2a395c06d84cb7f207a)]:
  - @sjsf/skeleton3-theme@2.3.0
  - @sjsf/daisyui5-theme@2.3.0
  - @sjsf/shadcn4-theme@2.3.0
  - @sjsf/shadcn-theme@2.3.0
  - @sjsf/form@2.3.0
  - @sjsf/ajv8-validator@2.3.0
  - @sjsf/basic-theme@2.3.0
  - @sjsf/cfworker-validator@2.3.0
  - @sjsf/daisyui-theme@2.3.0
  - @sjsf/flowbite-icons@2.3.0
  - @sjsf/flowbite-theme@2.3.0
  - @sjsf/flowbite3-theme@2.3.0
  - @sjsf/lucide-icons@2.3.0
  - @sjsf/moving-icons@2.3.0
  - @sjsf/radix-icons@2.3.0
  - @sjsf/schemasafe-validator@2.3.0
  - @sjsf/skeleton-theme@2.3.0
  - @sjsf/sveltekit@2.3.0
  - testing@1.0.11
  - @sjsf/valibot-validator@2.3.0
  - @sjsf/zod-validator@2.3.0
  - @sjsf/zod4-validator@2.3.0

## 1.8.2

### Patch Changes

- Updated dependencies [[`bab9bce`](https://github.com/x0k/svelte-jsonschema-form/commit/bab9bce095f75884fb7444f9c8a6640599c861e1)]:
  - @sjsf/form@2.2.4
  - @sjsf/ajv8-validator@2.2.4
  - @sjsf/basic-theme@2.2.4
  - @sjsf/cfworker-validator@2.2.4
  - @sjsf/daisyui-theme@2.2.4
  - @sjsf/daisyui5-theme@2.2.4
  - @sjsf/flowbite-icons@2.2.4
  - @sjsf/flowbite-theme@2.2.4
  - @sjsf/flowbite3-theme@2.2.4
  - @sjsf/lucide-icons@2.2.4
  - @sjsf/moving-icons@2.2.4
  - @sjsf/radix-icons@2.2.4
  - @sjsf/schemasafe-validator@2.2.4
  - @sjsf/shadcn-theme@2.2.4
  - @sjsf/shadcn4-theme@2.2.4
  - @sjsf/skeleton-theme@2.2.4
  - @sjsf/skeleton3-theme@2.2.4
  - @sjsf/sveltekit@2.2.4
  - testing@1.0.10
  - @sjsf/valibot-validator@2.2.4
  - @sjsf/zod-validator@2.2.4
  - @sjsf/zod4-validator@2.2.4

## 1.8.1

### Patch Changes

- Updated dependencies [[`8be9383`](https://github.com/x0k/svelte-jsonschema-form/commit/8be93831dfcda3716067dc02349f6c4011489967), [`59d5b91`](https://github.com/x0k/svelte-jsonschema-form/commit/59d5b910f5126018222453c4063642148e4189e2), [`a6e6cba`](https://github.com/x0k/svelte-jsonschema-form/commit/a6e6cba6c63c5cd47d938c401bb89c293b512d3f)]:
  - @sjsf/form@2.2.3
  - @sjsf/skeleton3-theme@2.2.3
  - @sjsf/ajv8-validator@2.2.3
  - @sjsf/basic-theme@2.2.3
  - @sjsf/cfworker-validator@2.2.3
  - @sjsf/daisyui-theme@2.2.3
  - @sjsf/daisyui5-theme@2.2.3
  - @sjsf/flowbite-icons@2.2.3
  - @sjsf/flowbite-theme@2.2.3
  - @sjsf/flowbite3-theme@2.2.3
  - @sjsf/lucide-icons@2.2.3
  - @sjsf/moving-icons@2.2.3
  - @sjsf/radix-icons@2.2.3
  - @sjsf/schemasafe-validator@2.2.3
  - @sjsf/shadcn-theme@2.2.3
  - @sjsf/shadcn4-theme@2.2.3
  - @sjsf/skeleton-theme@2.2.3
  - @sjsf/sveltekit@2.2.3
  - testing@1.0.9
  - @sjsf/valibot-validator@2.2.3
  - @sjsf/zod-validator@2.2.3
  - @sjsf/zod4-validator@2.2.3

## 1.8.0

### Minor Changes

- Add `zod` and ` valibot` options for online code editor ([`39e3b2f`](https://github.com/x0k/svelte-jsonschema-form/commit/39e3b2f64b8e4f2a0a1b219ab04fa5c621f3a997))

### Patch Changes

- Split examples into two pages ([`0cfde6e`](https://github.com/x0k/svelte-jsonschema-form/commit/0cfde6e151619f7b2b26b45dcf1c3df057b48a8f))

- Fix links src and target ([`ce218b5`](https://github.com/x0k/svelte-jsonschema-form/commit/ce218b5670fffe0fc53d948ab80388d082461b67))

- Simplify usage demo ([`e1c88d9`](https://github.com/x0k/svelte-jsonschema-form/commit/e1c88d9c102abcc88afd3db51d0d8a33d4cbf453))

- Humanize validator names, rename examples pages ([`f6333b7`](https://github.com/x0k/svelte-jsonschema-form/commit/f6333b79cdab1ebb23a31724d7097b25041c733a))

## 1.7.2

### Patch Changes

- Updated dependencies [[`5459194`](https://github.com/x0k/svelte-jsonschema-form/commit/5459194fe7d0dee45f9b78348835ccc9f5519680), [`40009f4`](https://github.com/x0k/svelte-jsonschema-form/commit/40009f4f93f678fda95d8a0c1405577b75086d62), [`6daec53`](https://github.com/x0k/svelte-jsonschema-form/commit/6daec532a3c5faf0c52248833be427e4ff0638c9)]:
  - @sjsf/sveltekit@2.2.2
  - @sjsf/shadcn4-theme@2.2.2
  - @sjsf/ajv8-validator@2.2.2
  - @sjsf/basic-theme@2.2.2
  - @sjsf/cfworker-validator@2.2.2
  - @sjsf/daisyui-theme@2.2.2
  - @sjsf/daisyui5-theme@2.2.2
  - @sjsf/flowbite-icons@2.2.2
  - @sjsf/flowbite-theme@2.2.2
  - @sjsf/flowbite3-theme@2.2.2
  - @sjsf/form@2.2.2
  - @sjsf/lucide-icons@2.2.2
  - @sjsf/moving-icons@2.2.2
  - @sjsf/radix-icons@2.2.2
  - @sjsf/schemasafe-validator@2.2.2
  - @sjsf/shadcn-theme@2.2.2
  - @sjsf/skeleton-theme@2.2.2
  - @sjsf/skeleton3-theme@2.2.2
  - @sjsf/valibot-validator@2.2.2
  - @sjsf/zod-validator@2.2.2
  - @sjsf/zod4-validator@2.2.2
  - testing@1.0.8

## 1.7.1

### Patch Changes

- Deprecate `from.context` property ([#159](https://github.com/x0k/svelte-jsonschema-form/pull/159))

- Updated dependencies [[`9cf65bd`](https://github.com/x0k/svelte-jsonschema-form/commit/9cf65bdfc54bc5a3da432fd1d2e01501c31e0993), [`5bb7db6`](https://github.com/x0k/svelte-jsonschema-form/commit/5bb7db6fdbab2a3dcba2a84465c1207a12c10d16)]:
  - @sjsf/form@2.2.1
  - @sjsf/flowbite3-theme@2.2.1
  - @sjsf/skeleton3-theme@2.2.1
  - @sjsf/daisyui5-theme@2.2.1
  - @sjsf/flowbite-theme@2.2.1
  - @sjsf/skeleton-theme@2.2.1
  - @sjsf/daisyui-theme@2.2.1
  - @sjsf/shadcn4-theme@2.2.1
  - @sjsf/shadcn-theme@2.2.1
  - @sjsf/basic-theme@2.2.1
  - @sjsf/sveltekit@2.2.1
  - testing@1.0.7
  - @sjsf/ajv8-validator@2.2.1
  - @sjsf/cfworker-validator@2.2.1
  - @sjsf/flowbite-icons@2.2.1
  - @sjsf/lucide-icons@2.2.1
  - @sjsf/moving-icons@2.2.1
  - @sjsf/radix-icons@2.2.1
  - @sjsf/schemasafe-validator@2.2.1
  - @sjsf/valibot-validator@2.2.1
  - @sjsf/zod-validator@2.2.1
  - @sjsf/zod4-validator@2.2.1

## 1.7.0

### Minor Changes

- Add Valibot validator package ([#156](https://github.com/x0k/svelte-jsonschema-form/pull/156))

### Patch Changes

- Migrate to `task.svelte` lib ([`9610914`](https://github.com/x0k/svelte-jsonschema-form/commit/9610914a1d13d532dcd31f40986521edcbcae590))

- Updated dependencies [[`803d56d`](https://github.com/x0k/svelte-jsonschema-form/commit/803d56dcb8dd0fe135d104ecbdb54eb529a83401), [`d03234b`](https://github.com/x0k/svelte-jsonschema-form/commit/d03234b8247eda3c03b3c11076f9dd0409e75d22), [`3488450`](https://github.com/x0k/svelte-jsonschema-form/commit/3488450e7b26e285a17f86996beb32e7dbdc7b66), [`890e80b`](https://github.com/x0k/svelte-jsonschema-form/commit/890e80bc5474ed5d10f520bb8736bc9c17fa5109), [`9b184a6`](https://github.com/x0k/svelte-jsonschema-form/commit/9b184a61bb298a4b95382c8db93ec950f02ca6ab), [`9ff178c`](https://github.com/x0k/svelte-jsonschema-form/commit/9ff178ca6e4cb98e771cccef583c07c9369992e2)]:
  - @sjsf/form@2.2.0
  - @sjsf/sveltekit@2.2.0
  - @sjsf/zod4-validator@2.2.0
  - @sjsf/valibot-validator@2.2.0
  - @sjsf/ajv8-validator@2.2.0
  - @sjsf/basic-theme@2.2.0
  - @sjsf/cfworker-validator@2.2.0
  - @sjsf/daisyui-theme@2.2.0
  - @sjsf/daisyui5-theme@2.2.0
  - @sjsf/flowbite-icons@2.2.0
  - @sjsf/flowbite-theme@2.2.0
  - @sjsf/flowbite3-theme@2.2.0
  - @sjsf/lucide-icons@2.2.0
  - @sjsf/moving-icons@2.2.0
  - @sjsf/radix-icons@2.2.0
  - @sjsf/schemasafe-validator@2.2.0
  - @sjsf/shadcn-theme@2.2.0
  - @sjsf/shadcn4-theme@2.2.0
  - @sjsf/skeleton-theme@2.2.0
  - @sjsf/skeleton3-theme@2.2.0
  - testing@1.0.6
  - @sjsf/zod-validator@2.2.0

## 1.6.8

### Patch Changes

- Updated dependencies [[`0fc7204`](https://github.com/x0k/svelte-jsonschema-form/commit/0fc72043fc4db0ca25831023e1cef9c85c875d41), [`35afc7b`](https://github.com/x0k/svelte-jsonschema-form/commit/35afc7b801026f64fe2d9f278c2a31fd714fec48), [`f2f1cbc`](https://github.com/x0k/svelte-jsonschema-form/commit/f2f1cbcfcdcfe7e5999a69c5d21903f24a0be978)]:
  - @sjsf/daisyui5-theme@2.1.2
  - @sjsf/form@2.1.2
  - @sjsf/ajv8-validator@2.1.2
  - @sjsf/basic-theme@2.1.2
  - @sjsf/cfworker-validator@2.1.2
  - @sjsf/daisyui-theme@2.1.2
  - @sjsf/flowbite-icons@2.1.2
  - @sjsf/flowbite-theme@2.1.2
  - @sjsf/flowbite3-theme@2.1.2
  - @sjsf/lucide-icons@2.1.2
  - @sjsf/moving-icons@2.1.2
  - @sjsf/radix-icons@2.1.2
  - @sjsf/schemasafe-validator@2.1.2
  - @sjsf/shadcn-theme@2.1.2
  - @sjsf/shadcn4-theme@2.1.2
  - @sjsf/skeleton-theme@2.1.2
  - @sjsf/skeleton3-theme@2.1.2
  - @sjsf/sveltekit@2.1.2
  - testing@1.0.5
  - @sjsf/zod-validator@2.1.2
  - @sjsf/zod4-validator@2.1.2

## 1.6.7

### Patch Changes

- Updated dependencies [[`c80ae69`](https://github.com/x0k/svelte-jsonschema-form/commit/c80ae69567bd4d317e5e15dcb67a5c24b77ba428)]:
  - @sjsf/sveltekit@2.1.1
  - @sjsf/ajv8-validator@2.1.1
  - @sjsf/basic-theme@2.1.1
  - @sjsf/cfworker-validator@2.1.1
  - @sjsf/daisyui-theme@2.1.1
  - @sjsf/daisyui5-theme@2.1.1
  - @sjsf/flowbite-icons@2.1.1
  - @sjsf/flowbite-theme@2.1.1
  - @sjsf/flowbite3-theme@2.1.1
  - @sjsf/form@2.1.1
  - @sjsf/lucide-icons@2.1.1
  - @sjsf/moving-icons@2.1.1
  - @sjsf/radix-icons@2.1.1
  - @sjsf/schemasafe-validator@2.1.1
  - @sjsf/shadcn-theme@2.1.1
  - @sjsf/shadcn4-theme@2.1.1
  - @sjsf/skeleton-theme@2.1.1
  - @sjsf/skeleton3-theme@2.1.1
  - @sjsf/zod-validator@2.1.1
  - @sjsf/zod4-validator@2.1.1
  - testing@1.0.4

## 1.6.6

### Patch Changes

- Updated dependencies [[`365562e`](https://github.com/x0k/svelte-jsonschema-form/commit/365562e8e2771dd3d2387dc2454f37c8ee781be7)]:
  - @sjsf/zod4-validator@2.1.0
  - @sjsf/ajv8-validator@2.1.0
  - @sjsf/basic-theme@2.1.0
  - @sjsf/cfworker-validator@2.1.0
  - @sjsf/daisyui-theme@2.1.0
  - @sjsf/daisyui5-theme@2.1.0
  - @sjsf/flowbite-icons@2.1.0
  - @sjsf/flowbite-theme@2.1.0
  - @sjsf/flowbite3-theme@2.1.0
  - @sjsf/form@2.1.0
  - @sjsf/lucide-icons@2.1.0
  - @sjsf/moving-icons@2.1.0
  - @sjsf/radix-icons@2.1.0
  - @sjsf/schemasafe-validator@2.1.0
  - @sjsf/shadcn-theme@2.1.0
  - @sjsf/shadcn4-theme@2.1.0
  - @sjsf/skeleton-theme@2.1.0
  - @sjsf/skeleton3-theme@2.1.0
  - @sjsf/sveltekit@2.1.0
  - @sjsf/zod-validator@2.1.0
  - testing@1.0.3

## 1.6.5

### Patch Changes

- Updated dependencies [[`f8278d1`](https://github.com/x0k/svelte-jsonschema-form/commit/f8278d1c60bdf954e8455ba7a9009481348f44ab), [`d06b974`](https://github.com/x0k/svelte-jsonschema-form/commit/d06b974a79b26bb2a6501e72cfe3806331292b56), [`e9f95fe`](https://github.com/x0k/svelte-jsonschema-form/commit/e9f95fe89ffed00eec7f6ce434f30dbedea117cc), [`1547017`](https://github.com/x0k/svelte-jsonschema-form/commit/154701705f661535d696ed8ace49976397479e21)]:
  - @sjsf/flowbite3-theme@2.0.2
  - @sjsf/skeleton3-theme@2.0.2
  - @sjsf/daisyui5-theme@2.0.2
  - @sjsf/shadcn4-theme@2.0.2
  - @sjsf/basic-theme@2.0.2
  - @sjsf/form@2.0.2
  - @sjsf/sveltekit@2.0.2
  - @sjsf/ajv8-validator@2.0.2
  - @sjsf/cfworker-validator@2.0.2
  - @sjsf/daisyui-theme@2.0.2
  - @sjsf/flowbite-icons@2.0.2
  - @sjsf/flowbite-theme@2.0.2
  - @sjsf/lucide-icons@2.0.2
  - @sjsf/moving-icons@2.0.2
  - @sjsf/radix-icons@2.0.2
  - @sjsf/schemasafe-validator@2.0.2
  - @sjsf/shadcn-theme@2.0.2
  - @sjsf/skeleton-theme@2.0.2
  - testing@1.0.2
  - @sjsf/zod-validator@2.0.2

## 1.6.4

### Patch Changes

- Updated dependencies [[`d3c05fe`](https://github.com/x0k/svelte-jsonschema-form/commit/d3c05fe33cb0847b4db3422a46e3372988dc40fc), [`4cb070f`](https://github.com/x0k/svelte-jsonschema-form/commit/4cb070f04883ca9d22bdcfbd1ce393ba15b2eac9), [`935d414`](https://github.com/x0k/svelte-jsonschema-form/commit/935d41467d0a2d84e9f0c5dd2cf9e8f8b9f6f406)]:
  - @sjsf/form@2.0.1
  - @sjsf/shadcn4-theme@2.0.1
  - @sjsf/shadcn-theme@2.0.1
  - @sjsf/ajv8-validator@2.0.1
  - @sjsf/basic-theme@2.0.1
  - @sjsf/cfworker-validator@2.0.1
  - @sjsf/daisyui-theme@2.0.1
  - @sjsf/daisyui5-theme@2.0.1
  - @sjsf/flowbite-icons@2.0.1
  - @sjsf/flowbite-theme@2.0.1
  - @sjsf/flowbite3-theme@2.0.1
  - @sjsf/lucide-icons@2.0.1
  - @sjsf/moving-icons@2.0.1
  - @sjsf/radix-icons@2.0.1
  - @sjsf/schemasafe-validator@2.0.1
  - @sjsf/skeleton-theme@2.0.1
  - @sjsf/skeleton3-theme@2.0.1
  - @sjsf/sveltekit@2.0.1
  - testing@1.0.1
  - @sjsf/zod-validator@2.0.1

## 1.6.3

### Patch Changes

- Add a note about the explicit use of `extra` widgets (#120) ([#121](https://github.com/x0k/svelte-jsonschema-form/pull/121))

- Updated dependencies [[`7458946`](https://github.com/x0k/svelte-jsonschema-form/commit/745894612d726cd5ceb74640a19620361967aab3), [`61b8dab`](https://github.com/x0k/svelte-jsonschema-form/commit/61b8daba452f2490457a2b6f202c81276705efc4), [`38ae583`](https://github.com/x0k/svelte-jsonschema-form/commit/38ae58337d6b240a4fda87d4428bd979a952baf7), [`2599b27`](https://github.com/x0k/svelte-jsonschema-form/commit/2599b27fd74fb9428a363671f7b32d48652b82fb), [`92346b8`](https://github.com/x0k/svelte-jsonschema-form/commit/92346b8f7ba0dc7cddc24eda7839f9d766b0ab31), [`5ef2023`](https://github.com/x0k/svelte-jsonschema-form/commit/5ef202327f6cd8930cafa4504258accacf115e62), [`cff3574`](https://github.com/x0k/svelte-jsonschema-form/commit/cff3574d8921e4fa09fd55c1c60c2e95a4984297), [`234553f`](https://github.com/x0k/svelte-jsonschema-form/commit/234553f9590c0381566361798ba32f0d0b09cec9), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`0aa1555`](https://github.com/x0k/svelte-jsonschema-form/commit/0aa15554efa7306f0a7d2adcb3b05785c2e0125e), [`bf0099a`](https://github.com/x0k/svelte-jsonschema-form/commit/bf0099a6334e47b1d488cbb3bf85d5e9778caf9b), [`b215668`](https://github.com/x0k/svelte-jsonschema-form/commit/b215668587f9add91fc848cc579746303f3ba0f7), [`3f780ca`](https://github.com/x0k/svelte-jsonschema-form/commit/3f780cab808f9316911d9b13b39b7ce159c8f234), [`481102f`](https://github.com/x0k/svelte-jsonschema-form/commit/481102fa6d4ba128d335de2716c56ce4fa2e58b3), [`f1c6d71`](https://github.com/x0k/svelte-jsonschema-form/commit/f1c6d713afbcee2de58d78770041c674bc3adc1f), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`d1d5505`](https://github.com/x0k/svelte-jsonschema-form/commit/d1d550579700f413b8b32345ad1c17e5a9b6aaf4), [`00a1ea1`](https://github.com/x0k/svelte-jsonschema-form/commit/00a1ea1c431c7f8637cb2cc5e3aa73dd6d94771f), [`29a22fb`](https://github.com/x0k/svelte-jsonschema-form/commit/29a22fbc82a7ce6fb810e2c1d04e4e93188258d9), [`e8eaae3`](https://github.com/x0k/svelte-jsonschema-form/commit/e8eaae3d332ced78d87748d56dd0f05117ec92d5), [`e904c7f`](https://github.com/x0k/svelte-jsonschema-form/commit/e904c7f59daf600188ef02ce8c4ee6d7f843656f), [`8e9c082`](https://github.com/x0k/svelte-jsonschema-form/commit/8e9c082fe3cd2952d7d78dd0b5f181ebe8c8fe41), [`99b77fb`](https://github.com/x0k/svelte-jsonschema-form/commit/99b77fb416960e7204154a29826684af1939792a), [`cd3ebbb`](https://github.com/x0k/svelte-jsonschema-form/commit/cd3ebbb3a42ca7c730c1a0592a9325c41b3d2563), [`4abf5d6`](https://github.com/x0k/svelte-jsonschema-form/commit/4abf5d6660e27e8986cb0012585920457682eaf9), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`ba140fb`](https://github.com/x0k/svelte-jsonschema-form/commit/ba140fb1ad3e371cb5c163b869998e20750db939), [`f6588ff`](https://github.com/x0k/svelte-jsonschema-form/commit/f6588ff52f88ee9d6f5c1cebdcb80db8b736acea), [`1669b70`](https://github.com/x0k/svelte-jsonschema-form/commit/1669b7072ba474f53a0d23cbb27596c44f7397bd), [`f37bf4a`](https://github.com/x0k/svelte-jsonschema-form/commit/f37bf4a9e49eec84bb64b8471ff8f34bc056fdd8), [`e4b7e63`](https://github.com/x0k/svelte-jsonschema-form/commit/e4b7e63a3b8ff17c658cf9659bdc58f2dd0f7d19), [`c7601fc`](https://github.com/x0k/svelte-jsonschema-form/commit/c7601fcdedbc60e9e1546c302248408fb4155ca7), [`1a552e8`](https://github.com/x0k/svelte-jsonschema-form/commit/1a552e8f43c65a3af595f313739200ca97c69e97), [`749a333`](https://github.com/x0k/svelte-jsonschema-form/commit/749a3333969401b8758f28672585f1ba7a140984), [`21e47cc`](https://github.com/x0k/svelte-jsonschema-form/commit/21e47cccb6f53c698582db9c3639a33672e21552), [`ebb8315`](https://github.com/x0k/svelte-jsonschema-form/commit/ebb83153f49052b368b1a5e543f43dc6e3bb8922), [`d75d847`](https://github.com/x0k/svelte-jsonschema-form/commit/d75d84772fdc7636ddc0862719d69f3f296e15bc), [`1da5c84`](https://github.com/x0k/svelte-jsonschema-form/commit/1da5c84e06d61eee970d3149bad2a5bddea16e35), [`8fa706b`](https://github.com/x0k/svelte-jsonschema-form/commit/8fa706b7e69ec3cba54e689a536b1038ff8e5c83), [`b1221f9`](https://github.com/x0k/svelte-jsonschema-form/commit/b1221f9536dec48a26f8d93d4ded8cebe21faf5d), [`56bafda`](https://github.com/x0k/svelte-jsonschema-form/commit/56bafda368e3729210d15451a76a7d48013ef0b5), [`66a6d00`](https://github.com/x0k/svelte-jsonschema-form/commit/66a6d00efe15b0f56d5c5b3bb8bcf15aff917586), [`6650513`](https://github.com/x0k/svelte-jsonschema-form/commit/6650513fe68d1e859960483b899b9f8ce049975f), [`95e52e6`](https://github.com/x0k/svelte-jsonschema-form/commit/95e52e6e70620007be1b05a7880376b24215d4cb), [`8606f26`](https://github.com/x0k/svelte-jsonschema-form/commit/8606f26c183cdfaf6e37a889412930e59714aad9), [`768f8c2`](https://github.com/x0k/svelte-jsonschema-form/commit/768f8c206e475dc6acdeaf8a4db7fa8c4ce4d965), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`ce19144`](https://github.com/x0k/svelte-jsonschema-form/commit/ce19144520e76e8071ae3066a6f41964643e9187), [`bd497f3`](https://github.com/x0k/svelte-jsonschema-form/commit/bd497f3e379b40c8983d2f9f5c8215a004d967ec), [`7ac8149`](https://github.com/x0k/svelte-jsonschema-form/commit/7ac8149dca317aed88331de0686399d064d4df90), [`43c86da`](https://github.com/x0k/svelte-jsonschema-form/commit/43c86da731ee53fbad8da451dcc4c534de39e881), [`ca04878`](https://github.com/x0k/svelte-jsonschema-form/commit/ca0487847f7f0209e4c1a2ce6198fdc46e887781), [`fe5517d`](https://github.com/x0k/svelte-jsonschema-form/commit/fe5517d3f62815887c0831f77dba9a9f65754794), [`c8237ab`](https://github.com/x0k/svelte-jsonschema-form/commit/c8237ab5a6de878a7018df050893fa3202a8b734), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`5206095`](https://github.com/x0k/svelte-jsonschema-form/commit/5206095ce57d9d69b38fc622ac50b72f9bbb5870), [`f176047`](https://github.com/x0k/svelte-jsonschema-form/commit/f1760471a86430283458cf330dbdb1b5d156fc78), [`1b072de`](https://github.com/x0k/svelte-jsonschema-form/commit/1b072dead8f4c7f60f237671cfc0058d14d18de1), [`9ca2d7f`](https://github.com/x0k/svelte-jsonschema-form/commit/9ca2d7f7aec5d0dec83f61032a38298d68757f01), [`b2a076b`](https://github.com/x0k/svelte-jsonschema-form/commit/b2a076bac88e6eec1af0ad3f04b08c717474d939), [`cb176ac`](https://github.com/x0k/svelte-jsonschema-form/commit/cb176ac730f085d715dbd68621c597babcf5c3b9), [`eb9ad24`](https://github.com/x0k/svelte-jsonschema-form/commit/eb9ad249cec7ff3eb678203948b7e430771af958), [`c616f00`](https://github.com/x0k/svelte-jsonschema-form/commit/c616f00b92f321c46e8c37d3eb52be51bb417a4d), [`7344087`](https://github.com/x0k/svelte-jsonschema-form/commit/73440877feb3438c49d4a9ebd59689ba8d69593e), [`83d8866`](https://github.com/x0k/svelte-jsonschema-form/commit/83d88664f65ce9c7cd767503120a4af5a8e4b657), [`1138f61`](https://github.com/x0k/svelte-jsonschema-form/commit/1138f616c30cd6e722bef3a037aed08e92033ac9), [`90e4964`](https://github.com/x0k/svelte-jsonschema-form/commit/90e49648c314c7c79d7d68abb89c824cb056d46c), [`9882dd8`](https://github.com/x0k/svelte-jsonschema-form/commit/9882dd8b84a19be80d47786708379fedcda2db31), [`bd15f11`](https://github.com/x0k/svelte-jsonschema-form/commit/bd15f119298bab9f8400bf39ed4a813e9ee1fd29), [`72bd3fc`](https://github.com/x0k/svelte-jsonschema-form/commit/72bd3fc0422f64134342c257e1d6e8a55bf4a9ac), [`d4185b1`](https://github.com/x0k/svelte-jsonschema-form/commit/d4185b13275106fc99b2cfdbe1bae43cfa8109f9), [`0f841a6`](https://github.com/x0k/svelte-jsonschema-form/commit/0f841a6f051b1e048df278b7aaf73d2f944a38dd), [`c72cbf2`](https://github.com/x0k/svelte-jsonschema-form/commit/c72cbf258fe9f60b3b0462baa758a5a570200124), [`dfd96e7`](https://github.com/x0k/svelte-jsonschema-form/commit/dfd96e75abd0c05ee246831e36e1fdd34957a166), [`b392c41`](https://github.com/x0k/svelte-jsonschema-form/commit/b392c41b3bc6f3ecfbd65a1481ff01a512db786b), [`e1832e7`](https://github.com/x0k/svelte-jsonschema-form/commit/e1832e7cdd1769d9e7a1eae2bcaae34b61fcd6c8), [`33fcab1`](https://github.com/x0k/svelte-jsonschema-form/commit/33fcab1e99d3da5d464cbd814b4f8445ceb2e4d9), [`da1f297`](https://github.com/x0k/svelte-jsonschema-form/commit/da1f297836a36b10abe499cfaf536b2a288a4edf), [`b54d3c4`](https://github.com/x0k/svelte-jsonschema-form/commit/b54d3c42720fa5c55b5aa93aeb09602808da0a28), [`daabc32`](https://github.com/x0k/svelte-jsonschema-form/commit/daabc32f7c3db21a763d755abd952a417d0d7e3b), [`ef7ea00`](https://github.com/x0k/svelte-jsonschema-form/commit/ef7ea0027037457b540bf3534759b9938d0d6620), [`701c3fc`](https://github.com/x0k/svelte-jsonschema-form/commit/701c3fc1e01e38c4c7168bdf0f0ab9b17be8cb50), [`f30da6d`](https://github.com/x0k/svelte-jsonschema-form/commit/f30da6d2b9161d848e3ec1be631d555b20783739), [`1c75328`](https://github.com/x0k/svelte-jsonschema-form/commit/1c753287e206049acec0d19aa60c85f8ef902b4c), [`7a82413`](https://github.com/x0k/svelte-jsonschema-form/commit/7a82413f237924b6e0d3942f4d988ceb5ca8229c), [`1e641de`](https://github.com/x0k/svelte-jsonschema-form/commit/1e641de9ce630da729bf295c508371dabaa2e802), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`f626bd8`](https://github.com/x0k/svelte-jsonschema-form/commit/f626bd8d42000b85d9a170890fadbb1c28ed9009), [`921c2bd`](https://github.com/x0k/svelte-jsonschema-form/commit/921c2bd638a4e45cb8ec7c498013d8b4e23c89bc), [`3c865f3`](https://github.com/x0k/svelte-jsonschema-form/commit/3c865f3fbd66d27ad35c6e7df89a9df439400288), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`d958dfc`](https://github.com/x0k/svelte-jsonschema-form/commit/d958dfc01fb53df12c3942ee778e680e805fcf79), [`a9dc859`](https://github.com/x0k/svelte-jsonschema-form/commit/a9dc8591f6e7cc240b947cded0dca2fd1280b622), [`69535c3`](https://github.com/x0k/svelte-jsonschema-form/commit/69535c3d53fd2d95b2e02d0fe5e6c309aa4d0df6), [`3ae493a`](https://github.com/x0k/svelte-jsonschema-form/commit/3ae493a8905e38122fe0a1f996e25c70334cce0d), [`64b29ba`](https://github.com/x0k/svelte-jsonschema-form/commit/64b29ba6e8061ad7fd6e68c55adcca7aaf1ffe5a), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`e9a861b`](https://github.com/x0k/svelte-jsonschema-form/commit/e9a861bfb77feea2d716c6123ff37580d5b65935), [`6cfff91`](https://github.com/x0k/svelte-jsonschema-form/commit/6cfff91a6ed28d82f3337a27f9bbddcd04a279a8), [`49e4b89`](https://github.com/x0k/svelte-jsonschema-form/commit/49e4b89f302c54fdb664e0604a316bf6ab02da30), [`73ee1fb`](https://github.com/x0k/svelte-jsonschema-form/commit/73ee1fb8c35b43c00e6e0d1045d3672f05e78842), [`b2c896b`](https://github.com/x0k/svelte-jsonschema-form/commit/b2c896b2058b56a4f4ee5794f490f6298a375f94), [`162b001`](https://github.com/x0k/svelte-jsonschema-form/commit/162b0018a630c58e72a775af02d6655cc8e65fab), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`6f4942b`](https://github.com/x0k/svelte-jsonschema-form/commit/6f4942b24f754ad99040f35cbaa2285d4d9d7c27), [`e21a9c1`](https://github.com/x0k/svelte-jsonschema-form/commit/e21a9c11285c13f0499f91bc6cbddb3e1a4a58f7), [`668eb67`](https://github.com/x0k/svelte-jsonschema-form/commit/668eb67e4c9b927f27d66e10caf3edd7a74b0ced), [`1ae4972`](https://github.com/x0k/svelte-jsonschema-form/commit/1ae49721a3628c6777b772b6c167e9c8343ec1cc), [`283d6de`](https://github.com/x0k/svelte-jsonschema-form/commit/283d6de26b63bbf65ec5d2c2e3c73e42ac43b898), [`d5c93c3`](https://github.com/x0k/svelte-jsonschema-form/commit/d5c93c32811cfb466a8b8c6849b3d215c403330b), [`5e85a87`](https://github.com/x0k/svelte-jsonschema-form/commit/5e85a873fe50283f0a2c09ed30e599c6f28fc6db), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`49c98e3`](https://github.com/x0k/svelte-jsonschema-form/commit/49c98e3b99405f233ad0cda2f2777b51e5609920), [`f359df1`](https://github.com/x0k/svelte-jsonschema-form/commit/f359df1edfe1f031ae0a0800df6a5d90bbee6f23), [`d569453`](https://github.com/x0k/svelte-jsonschema-form/commit/d569453b17f4187291dfb319b132dc00de7bf35a), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`41b184e`](https://github.com/x0k/svelte-jsonschema-form/commit/41b184e3a3836a2315f94d1327d8bd97318ceef4), [`0bcf9c6`](https://github.com/x0k/svelte-jsonschema-form/commit/0bcf9c674d9817f4665ef737284ac6e5514055f7), [`f6fd57c`](https://github.com/x0k/svelte-jsonschema-form/commit/f6fd57c724450da74b26fc63cdb5fdb510203613), [`2401eee`](https://github.com/x0k/svelte-jsonschema-form/commit/2401eee6d4fa8de6bcff5e7e589b67b8dc511ba5), [`e8f1bf5`](https://github.com/x0k/svelte-jsonschema-form/commit/e8f1bf5cc3462f2b00afa207c53a29b50bf97434), [`c43eb93`](https://github.com/x0k/svelte-jsonschema-form/commit/c43eb932cbb82b4ba802cd1aff4a35ae2a5f0c88), [`dfd96e7`](https://github.com/x0k/svelte-jsonschema-form/commit/dfd96e75abd0c05ee246831e36e1fdd34957a166), [`a7a8964`](https://github.com/x0k/svelte-jsonschema-form/commit/a7a896410a764801fe1e6d1bf20876b82f9b905f), [`71afdd2`](https://github.com/x0k/svelte-jsonschema-form/commit/71afdd2a32b88ae95b9799902a538b38da0ad7bb), [`18348cd`](https://github.com/x0k/svelte-jsonschema-form/commit/18348cd214840d7d4d377a32972b384cfc92d942), [`52676ca`](https://github.com/x0k/svelte-jsonschema-form/commit/52676ca7976f6cff6053bba48d73193881b93405), [`36b4f35`](https://github.com/x0k/svelte-jsonschema-form/commit/36b4f350315da2cef1dae064a5d373d8c86ce8a5), [`8f33350`](https://github.com/x0k/svelte-jsonschema-form/commit/8f33350406c80deb6092f720da99f0045b34f5d7), [`b2ed19b`](https://github.com/x0k/svelte-jsonschema-form/commit/b2ed19bfc0614c785f9eca6f3102757d224e981b), [`b0e8f5e`](https://github.com/x0k/svelte-jsonschema-form/commit/b0e8f5e715a66b31ed9ba40d08bf84091fbc7a61), [`1516c2d`](https://github.com/x0k/svelte-jsonschema-form/commit/1516c2dde9256c87118db659d7dd904b370d65ec), [`1d00405`](https://github.com/x0k/svelte-jsonschema-form/commit/1d00405aa38fbb11636b83027433a763fa23c931), [`50c357a`](https://github.com/x0k/svelte-jsonschema-form/commit/50c357a57b7819a83ceab99a96d09b21af848b17), [`ca01eea`](https://github.com/x0k/svelte-jsonschema-form/commit/ca01eea796eb5a7e5a56590d77bc0bebef4447b1), [`84f9ff9`](https://github.com/x0k/svelte-jsonschema-form/commit/84f9ff9cc15bd252da3967e9dcc1755ffa024e06)]:
  - @sjsf/ajv8-validator@2.0.0
  - @sjsf/form@2.0.0
  - @sjsf/skeleton3-theme@2.0.0
  - @sjsf/basic-theme@2.0.0
  - @sjsf/cfworker-validator@2.0.0
  - @sjsf/shadcn4-theme@2.0.0
  - @sjsf/skeleton-theme@2.0.0
  - @sjsf/daisyui5-theme@2.0.0
  - @sjsf/daisyui-theme@2.0.0
  - @sjsf/flowbite3-theme@2.0.0
  - @sjsf/flowbite-icons@2.0.0
  - @sjsf/flowbite-theme@2.0.0
  - @sjsf/lucide-icons@2.0.0
  - @sjsf/moving-icons@2.0.0
  - @sjsf/shadcn-theme@2.0.0
  - @sjsf/radix-icons@2.0.0
  - @sjsf/sveltekit@2.0.0
  - testing@1.0.0
  - @sjsf/zod-validator@2.0.0
  - @sjsf/schemasafe-validator@2.0.0

## 1.6.3-next.15

### Patch Changes

- Add a note about the explicit use of `extra` widgets (#120) ([#121](https://github.com/x0k/svelte-jsonschema-form/pull/121))

- Updated dependencies [[`00a1ea1`](https://github.com/x0k/svelte-jsonschema-form/commit/00a1ea1c431c7f8637cb2cc5e3aa73dd6d94771f), [`e904c7f`](https://github.com/x0k/svelte-jsonschema-form/commit/e904c7f59daf600188ef02ce8c4ee6d7f843656f), [`ba140fb`](https://github.com/x0k/svelte-jsonschema-form/commit/ba140fb1ad3e371cb5c163b869998e20750db939), [`21e47cc`](https://github.com/x0k/svelte-jsonschema-form/commit/21e47cccb6f53c698582db9c3639a33672e21552), [`95e52e6`](https://github.com/x0k/svelte-jsonschema-form/commit/95e52e6e70620007be1b05a7880376b24215d4cb), [`e1832e7`](https://github.com/x0k/svelte-jsonschema-form/commit/e1832e7cdd1769d9e7a1eae2bcaae34b61fcd6c8)]:
  - @sjsf/form@2.0.0-next.15
  - @sjsf/flowbite3-theme@2.0.0-next.15
  - @sjsf/skeleton3-theme@2.0.0-next.15
  - @sjsf/daisyui5-theme@2.0.0-next.15
  - @sjsf/flowbite-icons@2.0.0-next.15
  - @sjsf/flowbite-theme@2.0.0-next.15
  - @sjsf/skeleton-theme@2.0.0-next.15
  - @sjsf/daisyui-theme@2.0.0-next.15
  - @sjsf/shadcn4-theme@2.0.0-next.15
  - @sjsf/lucide-icons@2.0.0-next.15
  - @sjsf/moving-icons@2.0.0-next.15
  - @sjsf/shadcn-theme@2.0.0-next.15
  - @sjsf/basic-theme@2.0.0-next.15
  - @sjsf/radix-icons@2.0.0-next.15
  - @sjsf/sveltekit@2.0.0-next.15
  - testing@1.0.0-next.15
  - @sjsf/ajv8-validator@2.0.0-next.15
  - @sjsf/cfworker-validator@2.0.0-next.15
  - @sjsf/schemasafe-validator@2.0.0-next.15
  - @sjsf/zod-validator@2.0.0-next.15

## 1.6.3-next.14

### Patch Changes

- Updated dependencies [[`8e9c082`](https://github.com/x0k/svelte-jsonschema-form/commit/8e9c082fe3cd2952d7d78dd0b5f181ebe8c8fe41)]:
  - @sjsf/shadcn4-theme@2.0.0-next.14
  - @sjsf/ajv8-validator@2.0.0-next.14
  - @sjsf/basic-theme@2.0.0-next.14
  - @sjsf/cfworker-validator@2.0.0-next.14
  - @sjsf/daisyui-theme@2.0.0-next.14
  - @sjsf/daisyui5-theme@2.0.0-next.14
  - @sjsf/flowbite-icons@2.0.0-next.14
  - @sjsf/flowbite-theme@2.0.0-next.14
  - @sjsf/flowbite3-theme@2.0.0-next.14
  - @sjsf/form@2.0.0-next.14
  - @sjsf/lucide-icons@2.0.0-next.14
  - @sjsf/moving-icons@2.0.0-next.14
  - @sjsf/radix-icons@2.0.0-next.14
  - @sjsf/schemasafe-validator@2.0.0-next.14
  - @sjsf/shadcn-theme@2.0.0-next.14
  - @sjsf/skeleton-theme@2.0.0-next.14
  - @sjsf/skeleton3-theme@2.0.0-next.14
  - @sjsf/sveltekit@2.0.0-next.14
  - @sjsf/zod-validator@2.0.0-next.14
  - testing@0.1.0-next.14

## 1.6.3-next.13

### Patch Changes

- Updated dependencies [[`234553f`](https://github.com/x0k/svelte-jsonschema-form/commit/234553f9590c0381566361798ba32f0d0b09cec9)]:
  - @sjsf/shadcn4-theme@2.0.0-next.13
  - @sjsf/ajv8-validator@2.0.0-next.13
  - @sjsf/basic-theme@2.0.0-next.13
  - @sjsf/cfworker-validator@2.0.0-next.13
  - @sjsf/daisyui-theme@2.0.0-next.13
  - @sjsf/daisyui5-theme@2.0.0-next.13
  - @sjsf/flowbite-icons@2.0.0-next.13
  - @sjsf/flowbite-theme@2.0.0-next.13
  - @sjsf/flowbite3-theme@2.0.0-next.13
  - @sjsf/form@2.0.0-next.13
  - @sjsf/lucide-icons@2.0.0-next.13
  - @sjsf/moving-icons@2.0.0-next.13
  - @sjsf/radix-icons@2.0.0-next.13
  - @sjsf/schemasafe-validator@2.0.0-next.13
  - @sjsf/shadcn-theme@2.0.0-next.13
  - @sjsf/skeleton-theme@2.0.0-next.13
  - @sjsf/skeleton3-theme@2.0.0-next.13
  - @sjsf/sveltekit@2.0.0-next.13
  - @sjsf/zod-validator@2.0.0-next.13
  - testing@0.1.0-next.13

## 1.6.3-next.12

### Patch Changes

- Updated dependencies [[`38ae583`](https://github.com/x0k/svelte-jsonschema-form/commit/38ae58337d6b240a4fda87d4428bd979a952baf7), [`bd497f3`](https://github.com/x0k/svelte-jsonschema-form/commit/bd497f3e379b40c8983d2f9f5c8215a004d967ec), [`bd15f11`](https://github.com/x0k/svelte-jsonschema-form/commit/bd15f119298bab9f8400bf39ed4a813e9ee1fd29), [`f30da6d`](https://github.com/x0k/svelte-jsonschema-form/commit/f30da6d2b9161d848e3ec1be631d555b20783739), [`1c75328`](https://github.com/x0k/svelte-jsonschema-form/commit/1c753287e206049acec0d19aa60c85f8ef902b4c), [`1e641de`](https://github.com/x0k/svelte-jsonschema-form/commit/1e641de9ce630da729bf295c508371dabaa2e802), [`50c357a`](https://github.com/x0k/svelte-jsonschema-form/commit/50c357a57b7819a83ceab99a96d09b21af848b17)]:
  - @sjsf/form@2.0.0-next.12
  - @sjsf/flowbite3-theme@2.0.0-next.12
  - @sjsf/ajv8-validator@2.0.0-next.12
  - @sjsf/basic-theme@2.0.0-next.12
  - @sjsf/cfworker-validator@2.0.0-next.12
  - @sjsf/daisyui-theme@2.0.0-next.12
  - @sjsf/daisyui5-theme@2.0.0-next.12
  - @sjsf/flowbite-icons@2.0.0-next.12
  - @sjsf/flowbite-theme@2.0.0-next.12
  - @sjsf/lucide-icons@2.0.0-next.12
  - @sjsf/moving-icons@2.0.0-next.12
  - @sjsf/radix-icons@2.0.0-next.12
  - @sjsf/schemasafe-validator@2.0.0-next.12
  - @sjsf/shadcn-theme@2.0.0-next.12
  - @sjsf/skeleton-theme@2.0.0-next.12
  - @sjsf/skeleton3-theme@2.0.0-next.12
  - @sjsf/sveltekit@2.0.0-next.12
  - testing@0.1.0-next.12
  - @sjsf/zod-validator@2.0.0-next.12

## 1.6.3-next.11

### Patch Changes

- Updated dependencies [[`7ac8149`](https://github.com/x0k/svelte-jsonschema-form/commit/7ac8149dca317aed88331de0686399d064d4df90), [`162b001`](https://github.com/x0k/svelte-jsonschema-form/commit/162b0018a630c58e72a775af02d6655cc8e65fab), [`f6fd57c`](https://github.com/x0k/svelte-jsonschema-form/commit/f6fd57c724450da74b26fc63cdb5fdb510203613)]:
  - @sjsf/flowbite3-theme@2.0.0-next.11
  - @sjsf/form@2.0.0-next.11
  - @sjsf/ajv8-validator@2.0.0-next.11
  - @sjsf/basic-theme@2.0.0-next.11
  - @sjsf/cfworker-validator@2.0.0-next.11
  - @sjsf/daisyui-theme@2.0.0-next.11
  - @sjsf/daisyui5-theme@2.0.0-next.11
  - @sjsf/flowbite-icons@2.0.0-next.11
  - @sjsf/flowbite-theme@2.0.0-next.11
  - @sjsf/lucide-icons@2.0.0-next.11
  - @sjsf/moving-icons@2.0.0-next.11
  - @sjsf/radix-icons@2.0.0-next.11
  - @sjsf/schemasafe-validator@2.0.0-next.11
  - @sjsf/shadcn-theme@2.0.0-next.11
  - @sjsf/skeleton-theme@2.0.0-next.11
  - @sjsf/skeleton3-theme@2.0.0-next.11
  - @sjsf/sveltekit@2.0.0-next.11
  - testing@0.1.0-next.11
  - @sjsf/zod-validator@2.0.0-next.11

## 1.6.3-next.10

### Patch Changes

- Updated dependencies [[`0aa1555`](https://github.com/x0k/svelte-jsonschema-form/commit/0aa15554efa7306f0a7d2adcb3b05785c2e0125e), [`1669b70`](https://github.com/x0k/svelte-jsonschema-form/commit/1669b7072ba474f53a0d23cbb27596c44f7397bd), [`c5afc64`](https://github.com/x0k/svelte-jsonschema-form/commit/c5afc645948679acf4fa85d6ab7c9da2b89637a1), [`c8237ab`](https://github.com/x0k/svelte-jsonschema-form/commit/c8237ab5a6de878a7018df050893fa3202a8b734), [`d13af25`](https://github.com/x0k/svelte-jsonschema-form/commit/d13af25895cb30fc6d6f574a3e9651daac2d6ba3), [`c72cbf2`](https://github.com/x0k/svelte-jsonschema-form/commit/c72cbf258fe9f60b3b0462baa758a5a570200124), [`b392c41`](https://github.com/x0k/svelte-jsonschema-form/commit/b392c41b3bc6f3ecfbd65a1481ff01a512db786b), [`9d7c54e`](https://github.com/x0k/svelte-jsonschema-form/commit/9d7c54e1429a631fcc8d4ada3666c5cc74ec6061), [`3ae493a`](https://github.com/x0k/svelte-jsonschema-form/commit/3ae493a8905e38122fe0a1f996e25c70334cce0d), [`e21a9c1`](https://github.com/x0k/svelte-jsonschema-form/commit/e21a9c11285c13f0499f91bc6cbddb3e1a4a58f7), [`1557d57`](https://github.com/x0k/svelte-jsonschema-form/commit/1557d572f302b9fbca5d3c70e26f875e5e408005), [`71afdd2`](https://github.com/x0k/svelte-jsonschema-form/commit/71afdd2a32b88ae95b9799902a538b38da0ad7bb)]:
  - @sjsf/form@2.0.0-next.10
  - @sjsf/shadcn-theme@2.0.0-next.10
  - @sjsf/flowbite3-theme@2.0.0-next.10
  - @sjsf/lucide-icons@2.0.0-next.10
  - @sjsf/ajv8-validator@2.0.0-next.10
  - @sjsf/basic-theme@2.0.0-next.10
  - @sjsf/cfworker-validator@2.0.0-next.10
  - @sjsf/daisyui-theme@2.0.0-next.10
  - @sjsf/daisyui5-theme@2.0.0-next.10
  - @sjsf/flowbite-icons@2.0.0-next.10
  - @sjsf/flowbite-theme@2.0.0-next.10
  - @sjsf/moving-icons@2.0.0-next.10
  - @sjsf/radix-icons@2.0.0-next.10
  - @sjsf/schemasafe-validator@2.0.0-next.10
  - @sjsf/skeleton-theme@2.0.0-next.10
  - @sjsf/skeleton3-theme@2.0.0-next.10
  - @sjsf/sveltekit@2.0.0-next.10
  - testing@0.1.0-next.10
  - @sjsf/zod-validator@2.0.0-next.10

## 1.6.3-next.9

### Patch Changes

- Updated dependencies [[`5ef2023`](https://github.com/x0k/svelte-jsonschema-form/commit/5ef202327f6cd8930cafa4504258accacf115e62), [`99b77fb`](https://github.com/x0k/svelte-jsonschema-form/commit/99b77fb416960e7204154a29826684af1939792a), [`9882dd8`](https://github.com/x0k/svelte-jsonschema-form/commit/9882dd8b84a19be80d47786708379fedcda2db31), [`73ee1fb`](https://github.com/x0k/svelte-jsonschema-form/commit/73ee1fb8c35b43c00e6e0d1045d3672f05e78842), [`b2c896b`](https://github.com/x0k/svelte-jsonschema-form/commit/b2c896b2058b56a4f4ee5794f490f6298a375f94), [`2401eee`](https://github.com/x0k/svelte-jsonschema-form/commit/2401eee6d4fa8de6bcff5e7e589b67b8dc511ba5), [`e8f1bf5`](https://github.com/x0k/svelte-jsonschema-form/commit/e8f1bf5cc3462f2b00afa207c53a29b50bf97434), [`a7a8964`](https://github.com/x0k/svelte-jsonschema-form/commit/a7a896410a764801fe1e6d1bf20876b82f9b905f), [`18348cd`](https://github.com/x0k/svelte-jsonschema-form/commit/18348cd214840d7d4d377a32972b384cfc92d942), [`b2ed19b`](https://github.com/x0k/svelte-jsonschema-form/commit/b2ed19bfc0614c785f9eca6f3102757d224e981b), [`b0e8f5e`](https://github.com/x0k/svelte-jsonschema-form/commit/b0e8f5e715a66b31ed9ba40d08bf84091fbc7a61)]:
  - @sjsf/cfworker-validator@2.0.0-next.9
  - @sjsf/form@2.0.0-next.9
  - @sjsf/ajv8-validator@2.0.0-next.9
  - @sjsf/basic-theme@2.0.0-next.9
  - @sjsf/flowbite3-theme@2.0.0-next.9
  - @sjsf/zod-validator@2.0.0-next.9
  - @sjsf/schemasafe-validator@2.0.0-next.9
  - @sjsf/daisyui-theme@2.0.0-next.9
  - @sjsf/daisyui5-theme@2.0.0-next.9
  - @sjsf/flowbite-icons@2.0.0-next.9
  - @sjsf/flowbite-theme@2.0.0-next.9
  - @sjsf/lucide-icons@2.0.0-next.9
  - @sjsf/moving-icons@2.0.0-next.9
  - @sjsf/radix-icons@2.0.0-next.9
  - @sjsf/shadcn-theme@2.0.0-next.9
  - @sjsf/skeleton-theme@2.0.0-next.9
  - @sjsf/skeleton3-theme@2.0.0-next.9
  - @sjsf/sveltekit@2.0.0-next.9
  - testing@0.1.0-next.9

## 1.6.3-next.8

### Patch Changes

- Updated dependencies [[`61b8dab`](https://github.com/x0k/svelte-jsonschema-form/commit/61b8daba452f2490457a2b6f202c81276705efc4), [`92346b8`](https://github.com/x0k/svelte-jsonschema-form/commit/92346b8f7ba0dc7cddc24eda7839f9d766b0ab31), [`cff3574`](https://github.com/x0k/svelte-jsonschema-form/commit/cff3574d8921e4fa09fd55c1c60c2e95a4984297), [`943b016`](https://github.com/x0k/svelte-jsonschema-form/commit/943b0165716d242a97f328cb829ebcb9ad97cb97), [`29a22fb`](https://github.com/x0k/svelte-jsonschema-form/commit/29a22fbc82a7ce6fb810e2c1d04e4e93188258d9), [`1a552e8`](https://github.com/x0k/svelte-jsonschema-form/commit/1a552e8f43c65a3af595f313739200ca97c69e97), [`d75d847`](https://github.com/x0k/svelte-jsonschema-form/commit/d75d84772fdc7636ddc0862719d69f3f296e15bc), [`768f8c2`](https://github.com/x0k/svelte-jsonschema-form/commit/768f8c206e475dc6acdeaf8a4db7fa8c4ce4d965), [`9ca2d7f`](https://github.com/x0k/svelte-jsonschema-form/commit/9ca2d7f7aec5d0dec83f61032a38298d68757f01), [`cb176ac`](https://github.com/x0k/svelte-jsonschema-form/commit/cb176ac730f085d715dbd68621c597babcf5c3b9), [`ef7ea00`](https://github.com/x0k/svelte-jsonschema-form/commit/ef7ea0027037457b540bf3534759b9938d0d6620), [`7a82413`](https://github.com/x0k/svelte-jsonschema-form/commit/7a82413f237924b6e0d3942f4d988ceb5ca8229c), [`142c5fd`](https://github.com/x0k/svelte-jsonschema-form/commit/142c5fd130f3f880c4d66535c20ee58b15e22630), [`64b29ba`](https://github.com/x0k/svelte-jsonschema-form/commit/64b29ba6e8061ad7fd6e68c55adcca7aaf1ffe5a), [`0abcbc8`](https://github.com/x0k/svelte-jsonschema-form/commit/0abcbc898f5fe8ad8b819a8462da49d9901d9dff), [`49e4b89`](https://github.com/x0k/svelte-jsonschema-form/commit/49e4b89f302c54fdb664e0604a316bf6ab02da30), [`5bac73a`](https://github.com/x0k/svelte-jsonschema-form/commit/5bac73a563fdc3306a96d6317dbeac312bd25aba), [`1d00405`](https://github.com/x0k/svelte-jsonschema-form/commit/1d00405aa38fbb11636b83027433a763fa23c931), [`ca01eea`](https://github.com/x0k/svelte-jsonschema-form/commit/ca01eea796eb5a7e5a56590d77bc0bebef4447b1)]:
  - @sjsf/form@2.0.0-next.8
  - @sjsf/basic-theme@2.0.0-next.8
  - @sjsf/skeleton-theme@2.0.0-next.8
  - @sjsf/skeleton3-theme@2.0.0-next.8
  - @sjsf/flowbite-theme@2.0.0-next.8
  - @sjsf/shadcn-theme@2.0.0-next.8
  - @sjsf/daisyui-theme@2.0.0-next.8
  - @sjsf/flowbite3-theme@2.0.0-next.8
  - @sjsf/daisyui5-theme@2.0.0-next.8
  - @sjsf/ajv8-validator@2.0.0-next.8
  - @sjsf/cfworker-validator@2.0.0-next.8
  - @sjsf/flowbite-icons@2.0.0-next.8
  - @sjsf/lucide-icons@2.0.0-next.8
  - @sjsf/moving-icons@2.0.0-next.8
  - @sjsf/radix-icons@2.0.0-next.8
  - @sjsf/sveltekit@2.0.0-next.8
  - testing@0.1.0-next.8
  - @sjsf/zod-validator@2.0.0-next.8

## 1.6.3-next.7

### Patch Changes

- Updated dependencies [[`bf0099a`](https://github.com/x0k/svelte-jsonschema-form/commit/bf0099a6334e47b1d488cbb3bf85d5e9778caf9b), [`b215668`](https://github.com/x0k/svelte-jsonschema-form/commit/b215668587f9add91fc848cc579746303f3ba0f7), [`f1c6d71`](https://github.com/x0k/svelte-jsonschema-form/commit/f1c6d713afbcee2de58d78770041c674bc3adc1f), [`e8eaae3`](https://github.com/x0k/svelte-jsonschema-form/commit/e8eaae3d332ced78d87748d56dd0f05117ec92d5), [`f6588ff`](https://github.com/x0k/svelte-jsonschema-form/commit/f6588ff52f88ee9d6f5c1cebdcb80db8b736acea), [`749a333`](https://github.com/x0k/svelte-jsonschema-form/commit/749a3333969401b8758f28672585f1ba7a140984), [`6650513`](https://github.com/x0k/svelte-jsonschema-form/commit/6650513fe68d1e859960483b899b9f8ce049975f), [`ce19144`](https://github.com/x0k/svelte-jsonschema-form/commit/ce19144520e76e8071ae3066a6f41964643e9187), [`1138f61`](https://github.com/x0k/svelte-jsonschema-form/commit/1138f616c30cd6e722bef3a037aed08e92033ac9), [`90e4964`](https://github.com/x0k/svelte-jsonschema-form/commit/90e49648c314c7c79d7d68abb89c824cb056d46c), [`008f685`](https://github.com/x0k/svelte-jsonschema-form/commit/008f685ec375e6f988121d42d31ecef2c83a3d08), [`52676ca`](https://github.com/x0k/svelte-jsonschema-form/commit/52676ca7976f6cff6053bba48d73193881b93405)]:
  - @sjsf/skeleton3-theme@2.0.0-next.7
  - @sjsf/form@2.0.0-next.7
  - @sjsf/flowbite3-theme@2.0.0-next.7
  - @sjsf/daisyui5-theme@2.0.0-next.7
  - @sjsf/flowbite-theme@2.0.0-next.7
  - @sjsf/skeleton-theme@2.0.0-next.7
  - @sjsf/daisyui-theme@2.0.0-next.7
  - @sjsf/shadcn-theme@2.0.0-next.7
  - @sjsf/basic-theme@2.0.0-next.7
  - @sjsf/ajv8-validator@2.0.0-next.7
  - @sjsf/cfworker-validator@2.0.0-next.7
  - @sjsf/flowbite-icons@2.0.0-next.7
  - @sjsf/lucide-icons@2.0.0-next.7
  - @sjsf/moving-icons@2.0.0-next.7
  - @sjsf/radix-icons@2.0.0-next.7
  - @sjsf/sveltekit@2.0.0-next.7
  - testing@0.1.0-next.7
  - @sjsf/zod-validator@2.0.0-next.7

## 1.6.3-next.6

### Patch Changes

- Updated dependencies [[`2599b27`](https://github.com/x0k/svelte-jsonschema-form/commit/2599b27fd74fb9428a363671f7b32d48652b82fb), [`1b072de`](https://github.com/x0k/svelte-jsonschema-form/commit/1b072dead8f4c7f60f237671cfc0058d14d18de1), [`83d8866`](https://github.com/x0k/svelte-jsonschema-form/commit/83d88664f65ce9c7cd767503120a4af5a8e4b657), [`6cfff91`](https://github.com/x0k/svelte-jsonschema-form/commit/6cfff91a6ed28d82f3337a27f9bbddcd04a279a8), [`6f4942b`](https://github.com/x0k/svelte-jsonschema-form/commit/6f4942b24f754ad99040f35cbaa2285d4d9d7c27)]:
  - @sjsf/skeleton3-theme@2.0.0-next.6
  - @sjsf/daisyui5-theme@2.0.0-next.6
  - @sjsf/flowbite3-theme@2.0.0-next.6
  - @sjsf/flowbite-theme@2.0.0-next.6
  - @sjsf/skeleton-theme@2.0.0-next.6
  - @sjsf/daisyui-theme@2.0.0-next.6
  - @sjsf/shadcn-theme@2.0.0-next.6
  - @sjsf/basic-theme@2.0.0-next.6
  - @sjsf/form@2.0.0-next.6
  - @sjsf/sveltekit@2.0.0-next.6
  - @sjsf/ajv8-validator@2.0.0-next.6
  - @sjsf/cfworker-validator@2.0.0-next.6
  - @sjsf/flowbite-icons@2.0.0-next.6
  - @sjsf/lucide-icons@2.0.0-next.6
  - @sjsf/moving-icons@2.0.0-next.6
  - @sjsf/radix-icons@2.0.0-next.6
  - testing@0.1.0-next.6
  - @sjsf/zod-validator@2.0.0-next.6

## 1.6.3-next.5

### Patch Changes

- Updated dependencies [[`56bafda`](https://github.com/x0k/svelte-jsonschema-form/commit/56bafda368e3729210d15451a76a7d48013ef0b5), [`0f841a6`](https://github.com/x0k/svelte-jsonschema-form/commit/0f841a6f051b1e048df278b7aaf73d2f944a38dd), [`33fcab1`](https://github.com/x0k/svelte-jsonschema-form/commit/33fcab1e99d3da5d464cbd814b4f8445ceb2e4d9), [`69535c3`](https://github.com/x0k/svelte-jsonschema-form/commit/69535c3d53fd2d95b2e02d0fe5e6c309aa4d0df6), [`668eb67`](https://github.com/x0k/svelte-jsonschema-form/commit/668eb67e4c9b927f27d66e10caf3edd7a74b0ced), [`4cb4994`](https://github.com/x0k/svelte-jsonschema-form/commit/4cb4994f38ec86e836c7b1bd881ccd963b239072)]:
  - @sjsf/flowbite3-theme@2.0.0-next.5
  - @sjsf/daisyui5-theme@2.0.0-next.5
  - @sjsf/cfworker-validator@2.0.0-next.5
  - @sjsf/ajv8-validator@2.0.0-next.5
  - @sjsf/flowbite-icons@2.0.0-next.5
  - @sjsf/flowbite-theme@2.0.0-next.5
  - @sjsf/skeleton-theme@2.0.0-next.5
  - @sjsf/daisyui-theme@2.0.0-next.5
  - @sjsf/zod-validator@2.0.0-next.5
  - @sjsf/lucide-icons@2.0.0-next.5
  - @sjsf/moving-icons@2.0.0-next.5
  - @sjsf/shadcn-theme@2.0.0-next.5
  - @sjsf/basic-theme@2.0.0-next.5
  - @sjsf/radix-icons@2.0.0-next.5
  - @sjsf/sveltekit@2.0.0-next.5
  - @sjsf/form@2.0.0-next.5
  - @sjsf/skeleton3-theme@2.0.0-next.5
  - testing@0.1.0-next.5

## 1.6.3-next.4

### Patch Changes

- Updated dependencies [[`d6913c2`](https://github.com/x0k/svelte-jsonschema-form/commit/d6913c29b15d9ff9cecd3350bc42af583fba0439), [`d1d5505`](https://github.com/x0k/svelte-jsonschema-form/commit/d1d550579700f413b8b32345ad1c17e5a9b6aaf4), [`f37bf4a`](https://github.com/x0k/svelte-jsonschema-form/commit/f37bf4a9e49eec84bb64b8471ff8f34bc056fdd8), [`72bd3fc`](https://github.com/x0k/svelte-jsonschema-form/commit/72bd3fc0422f64134342c257e1d6e8a55bf4a9ac), [`41b184e`](https://github.com/x0k/svelte-jsonschema-form/commit/41b184e3a3836a2315f94d1327d8bd97318ceef4), [`c43eb93`](https://github.com/x0k/svelte-jsonschema-form/commit/c43eb932cbb82b4ba802cd1aff4a35ae2a5f0c88), [`84f9ff9`](https://github.com/x0k/svelte-jsonschema-form/commit/84f9ff9cc15bd252da3967e9dcc1755ffa024e06)]:
  - @sjsf/skeleton-theme@2.0.0-next.4
  - @sjsf/daisyui5-theme@2.0.0-next.4
  - @sjsf/form@2.0.0-next.4
  - @sjsf/cfworker-validator@2.0.0-next.4
  - @sjsf/moving-icons@2.0.0-next.4
  - @sjsf/ajv8-validator@2.0.0-next.4
  - @sjsf/basic-theme@2.0.0-next.4
  - @sjsf/daisyui-theme@2.0.0-next.4
  - @sjsf/flowbite-icons@2.0.0-next.4
  - @sjsf/flowbite-theme@2.0.0-next.4
  - @sjsf/lucide-icons@2.0.0-next.4
  - @sjsf/radix-icons@2.0.0-next.4
  - @sjsf/shadcn-theme@2.0.0-next.4
  - @sjsf/sveltekit@2.0.0-next.4
  - testing@0.1.0-next.4
  - @sjsf/zod-validator@2.0.0-next.4

## 1.6.3-next.3

### Patch Changes

- Updated dependencies [[`7458946`](https://github.com/x0k/svelte-jsonschema-form/commit/745894612d726cd5ceb74640a19620361967aab3), [`43c86da`](https://github.com/x0k/svelte-jsonschema-form/commit/43c86da731ee53fbad8da451dcc4c534de39e881), [`eb9ad24`](https://github.com/x0k/svelte-jsonschema-form/commit/eb9ad249cec7ff3eb678203948b7e430771af958), [`283d6de`](https://github.com/x0k/svelte-jsonschema-form/commit/283d6de26b63bbf65ec5d2c2e3c73e42ac43b898), [`d569453`](https://github.com/x0k/svelte-jsonschema-form/commit/d569453b17f4187291dfb319b132dc00de7bf35a), [`0bcf9c6`](https://github.com/x0k/svelte-jsonschema-form/commit/0bcf9c674d9817f4665ef737284ac6e5514055f7), [`1516c2d`](https://github.com/x0k/svelte-jsonschema-form/commit/1516c2dde9256c87118db659d7dd904b370d65ec)]:
  - @sjsf/ajv8-validator@2.0.0-next.3
  - @sjsf/form@2.0.0-next.3
  - @sjsf/daisyui-theme@2.0.0-next.3
  - @sjsf/daisyui5-theme@2.0.0-next.3
  - @sjsf/flowbite-theme@2.0.0-next.3
  - @sjsf/shadcn-theme@2.0.0-next.3
  - @sjsf/skeleton-theme@2.0.0-next.3
  - @sjsf/sveltekit@2.0.0-next.3
  - @sjsf/basic-theme@2.0.0-next.3
  - @sjsf/cfworker-validator@2.0.0-next.3
  - @sjsf/zod-validator@2.0.0-next.3

## 1.6.3-next.2

### Patch Changes

- Updated dependencies [[`da1f297`](https://github.com/x0k/svelte-jsonschema-form/commit/da1f297836a36b10abe499cfaf536b2a288a4edf)]:
  - @sjsf/daisyui5-theme@2.0.0-next.2
  - @sjsf/flowbite-theme@2.0.0-next.2
  - @sjsf/skeleton-theme@2.0.0-next.2
  - @sjsf/daisyui-theme@2.0.0-next.2
  - @sjsf/shadcn-theme@2.0.0-next.2
  - @sjsf/ajv8-validator@2.0.0-next.2
  - @sjsf/basic-theme@2.0.0-next.2
  - @sjsf/cfworker-validator@2.0.0-next.2
  - @sjsf/form@2.0.0-next.2
  - @sjsf/sveltekit@2.0.0-next.2
  - @sjsf/zod-validator@2.0.0-next.2

## 1.6.3-next.1

### Patch Changes

- Updated dependencies [[`8fa706b`](https://github.com/x0k/svelte-jsonschema-form/commit/8fa706b7e69ec3cba54e689a536b1038ff8e5c83), [`b1221f9`](https://github.com/x0k/svelte-jsonschema-form/commit/b1221f9536dec48a26f8d93d4ded8cebe21faf5d), [`fe5517d`](https://github.com/x0k/svelte-jsonschema-form/commit/fe5517d3f62815887c0831f77dba9a9f65754794), [`701c3fc`](https://github.com/x0k/svelte-jsonschema-form/commit/701c3fc1e01e38c4c7168bdf0f0ab9b17be8cb50), [`8f33350`](https://github.com/x0k/svelte-jsonschema-form/commit/8f33350406c80deb6092f720da99f0045b34f5d7)]:
  - @sjsf/form@2.0.0-next.1
  - @sjsf/daisyui5-theme@2.0.0-next.1
  - @sjsf/flowbite-theme@2.0.0-next.1
  - @sjsf/skeleton-theme@2.0.0-next.1
  - @sjsf/daisyui-theme@2.0.0-next.1
  - @sjsf/shadcn-theme@2.0.0-next.1
  - @sjsf/basic-theme@2.0.0-next.1
  - @sjsf/ajv8-validator@2.0.0-next.1
  - @sjsf/cfworker-validator@2.0.0-next.1
  - @sjsf/sveltekit@2.0.0-next.1
  - @sjsf/zod-validator@2.0.0-next.1

## 1.6.3-next.0

### Patch Changes

- Updated dependencies [[`3f780ca`](https://github.com/x0k/svelte-jsonschema-form/commit/3f780cab808f9316911d9b13b39b7ce159c8f234), [`481102f`](https://github.com/x0k/svelte-jsonschema-form/commit/481102fa6d4ba128d335de2716c56ce4fa2e58b3), [`cd3ebbb`](https://github.com/x0k/svelte-jsonschema-form/commit/cd3ebbb3a42ca7c730c1a0592a9325c41b3d2563), [`59196ba`](https://github.com/x0k/svelte-jsonschema-form/commit/59196ba2c479af7d3ff0cb3a8cded268811133e1), [`e4b7e63`](https://github.com/x0k/svelte-jsonschema-form/commit/e4b7e63a3b8ff17c658cf9659bdc58f2dd0f7d19), [`c616f00`](https://github.com/x0k/svelte-jsonschema-form/commit/c616f00b92f321c46e8c37d3eb52be51bb417a4d), [`dfd96e7`](https://github.com/x0k/svelte-jsonschema-form/commit/dfd96e75abd0c05ee246831e36e1fdd34957a166), [`b54d3c4`](https://github.com/x0k/svelte-jsonschema-form/commit/b54d3c42720fa5c55b5aa93aeb09602808da0a28), [`3c865f3`](https://github.com/x0k/svelte-jsonschema-form/commit/3c865f3fbd66d27ad35c6e7df89a9df439400288), [`a9dc859`](https://github.com/x0k/svelte-jsonschema-form/commit/a9dc8591f6e7cc240b947cded0dca2fd1280b622), [`1ae4972`](https://github.com/x0k/svelte-jsonschema-form/commit/1ae49721a3628c6777b772b6c167e9c8343ec1cc), [`d5c93c3`](https://github.com/x0k/svelte-jsonschema-form/commit/d5c93c32811cfb466a8b8c6849b3d215c403330b), [`dfd96e7`](https://github.com/x0k/svelte-jsonschema-form/commit/dfd96e75abd0c05ee246831e36e1fdd34957a166), [`3eaf430`](https://github.com/x0k/svelte-jsonschema-form/commit/3eaf430a9cf4161afafddae2a0ac9bcc05481e87)]:
  - @sjsf/form@2.0.0-next.0
  - @sjsf/basic-theme@2.0.0-next.0
  - @sjsf/daisyui-theme@2.0.0-next.0
  - @sjsf/flowbite-theme@2.0.0-next.0
  - @sjsf/skeleton-theme@2.0.0-next.0
  - @sjsf/shadcn-theme@2.0.0-next.0
  - @sjsf/daisyui5-theme@2.0.0-next.0
  - @sjsf/cfworker-validator@2.0.0-next.0
  - @sjsf/ajv8-validator@2.0.0-next.0
  - @sjsf/zod-validator@2.0.0-next.0
  - @sjsf/sveltekit@2.0.0-next.0

## 1.6.2

### Patch Changes

- Add information about workaround for <https://github.com/x0k/svelte-jsonschema-form/issues/48> ([`7cfbed8`](https://github.com/x0k/svelte-jsonschema-form/commit/7cfbed8a582d7a8dcc8d15ff9a6c0a1a7ada015e))

- Updated dependencies [[`baaee86`](https://github.com/x0k/svelte-jsonschema-form/commit/baaee86e23a192cd6d6a863a9247ce887e9a2881), [`94a28c4`](https://github.com/x0k/svelte-jsonschema-form/commit/94a28c4294a36788af504f85a489007f3f7f16cc)]:
  - @sjsf/form@1.9.2
  - @sjsf/ajv8-validator@1.9.2
  - @sjsf/cfworker-validator@1.9.2
  - @sjsf/daisyui-theme@1.9.2
  - @sjsf/flowbite-theme@1.9.2
  - @sjsf/shadcn-theme@1.9.2
  - @sjsf/skeleton-theme@1.9.2
  - @sjsf/sveltekit@1.9.2
  - @sjsf/zod-validator@1.9.2

## 1.6.1

### Patch Changes

- Add ui schema evaluation rules paragraph ([`00be16c`](https://github.com/x0k/svelte-jsonschema-form/commit/00be16c7e93860a9ce7179cead47928a3e6bab75))

- Updated dependencies [[`01d5f56`](https://github.com/x0k/svelte-jsonschema-form/commit/01d5f564b6a0865e75fc9d6033255b386086dec1)]:
  - @sjsf/form@1.9.1
  - @sjsf/ajv8-validator@1.9.1
  - @sjsf/cfworker-validator@1.9.1
  - @sjsf/daisyui-theme@1.9.1
  - @sjsf/flowbite-theme@1.9.1
  - @sjsf/shadcn-theme@1.9.1
  - @sjsf/skeleton-theme@1.9.1
  - @sjsf/sveltekit@1.9.1
  - @sjsf/zod-validator@1.9.1

## 1.6.0

### Minor Changes

- Add migration guides section ([#60](https://github.com/x0k/svelte-jsonschema-form/pull/60))

### Patch Changes

- Refactor multiple forms guide ([`8c1393d`](https://github.com/x0k/svelte-jsonschema-form/commit/8c1393d01a287380a874beca6ad551eca56e7468))

- Update SvelteKit integration guide ([#62](https://github.com/x0k/svelte-jsonschema-form/pull/62))

- Migrate to new components ([#60](https://github.com/x0k/svelte-jsonschema-form/pull/60))

- Update state transformation guide ([#56](https://github.com/x0k/svelte-jsonschema-form/pull/56))

- Update generic backend integration guide ([#61](https://github.com/x0k/svelte-jsonschema-form/pull/61))

- Updated dependencies [[`458ce6f`](https://github.com/x0k/svelte-jsonschema-form/commit/458ce6fc48bfd536c49c4b37c76e9156cd1725ec), [`af80d88`](https://github.com/x0k/svelte-jsonschema-form/commit/af80d88ff1d6e204f80c5354a672a38aec09725e), [`3efecb2`](https://github.com/x0k/svelte-jsonschema-form/commit/3efecb2af58db7aa676bb246e6382c9811a9b943), [`1aef3de`](https://github.com/x0k/svelte-jsonschema-form/commit/1aef3ded9a2ad6b5e11449bf501c99f9dab1bbf2), [`7ad876f`](https://github.com/x0k/svelte-jsonschema-form/commit/7ad876f2608125b3d4aafd602c54d2f56180889d), [`b12b3a6`](https://github.com/x0k/svelte-jsonschema-form/commit/b12b3a68a7f6f34bc050c794bf52af673695c702), [`f8358f3`](https://github.com/x0k/svelte-jsonschema-form/commit/f8358f3289b1b40994f9e11a95f4be6a76117e9a), [`6736f69`](https://github.com/x0k/svelte-jsonschema-form/commit/6736f69d54791b2e4e69adf9959b2120dae980bb), [`09dce24`](https://github.com/x0k/svelte-jsonschema-form/commit/09dce2442c2d3e68de527462966ff5d5122f09f9), [`e059b3f`](https://github.com/x0k/svelte-jsonschema-form/commit/e059b3fbb5b925e7f0343a20fbcc77c080050515), [`a8a58d1`](https://github.com/x0k/svelte-jsonschema-form/commit/a8a58d165167c997a587caf238c255e66c6f736b)]:
  - @sjsf/sveltekit@1.9.0
  - @sjsf/form@1.9.0
  - @sjsf/ajv8-validator@1.9.0
  - @sjsf/cfworker-validator@1.9.0
  - @sjsf/daisyui-theme@1.9.0
  - @sjsf/flowbite-theme@1.9.0
  - @sjsf/shadcn-theme@1.9.0
  - @sjsf/skeleton-theme@1.9.0
  - @sjsf/zod-validator@1.9.0

## 1.5.0

### Minor Changes

- Add changelogs section ([`9249f90`](https://github.com/x0k/svelte-jsonschema-form/commit/9249f904bb6c8f0cfd2aecfa59db7b45690741a7))

- - Fix validators instantiation code on `Multiple forms` page ([#52](https://github.com/x0k/svelte-jsonschema-form/pull/52))
  - Add API section to validator pages

### Patch Changes

- Migrate to `createForm3` ([#54](https://github.com/x0k/svelte-jsonschema-form/pull/54))

- Updated `custom validation` guide ([#47](https://github.com/x0k/svelte-jsonschema-form/pull/47))

- Migrate to astro 5 ([`140d6b1`](https://github.com/x0k/svelte-jsonschema-form/commit/140d6b1560b6abfacd0933d580bfdd78a5d3615c))

- Bump dev deps ([`a7dd2ce`](https://github.com/x0k/svelte-jsonschema-form/commit/a7dd2ce220f5cef42b154947ad265d5688feee29))

- Updated dependencies [[`8b969e9`](https://github.com/x0k/svelte-jsonschema-form/commit/8b969e9faec87ca482bcc33ed6b14ee3987cd10f), [`d68a37f`](https://github.com/x0k/svelte-jsonschema-form/commit/d68a37f3114688d0d4b9fb4b52ebe1b6cef8763d), [`ffc77e7`](https://github.com/x0k/svelte-jsonschema-form/commit/ffc77e73899a8855c6e1be656dc69174343c68c3), [`0943dbc`](https://github.com/x0k/svelte-jsonschema-form/commit/0943dbce286fe8afcfb520dc540dcb5509153c08), [`6ad8a5d`](https://github.com/x0k/svelte-jsonschema-form/commit/6ad8a5d37d00346b02bfc512adb3b7b31c03e7b6), [`01d1b60`](https://github.com/x0k/svelte-jsonschema-form/commit/01d1b60d2ef46e8e3700625a78978b83e968bf0c), [`8b969e9`](https://github.com/x0k/svelte-jsonschema-form/commit/8b969e9faec87ca482bcc33ed6b14ee3987cd10f), [`a7dd2ce`](https://github.com/x0k/svelte-jsonschema-form/commit/a7dd2ce220f5cef42b154947ad265d5688feee29)]:
  - @sjsf/sveltekit@1.8.0
  - @sjsf/form@1.8.0
  - @sjsf/ajv8-validator@1.8.0
  - @sjsf/shadcn-theme@1.8.0
  - @sjsf/cfworker-validator@1.8.0
  - @sjsf/skeleton-theme@1.8.0
  - @sjsf/daisyui-theme@1.8.0
  - @sjsf/zod-validator@1.8.0
  - @sjsf/flowbite-theme@1.8.0

## 1.4.0

### Minor Changes

- Add information about async validation ([#39](https://github.com/x0k/svelte-jsonschema-form/pull/39))

- Add validators section: ([#36](https://github.com/x0k/svelte-jsonschema-form/pull/36))
  - Ajv validator page
  - Zod validator page

  Add experimental note to the SvelteKit integration page

- Add `@sjsf/cfworker-validator` page ([#38](https://github.com/x0k/svelte-jsonschema-form/pull/38))

### Patch Changes

- Updated dependencies [[`874269c`](https://github.com/x0k/svelte-jsonschema-form/commit/874269c5dbdfa269371117806674275ec40e659f), [`28ca0db`](https://github.com/x0k/svelte-jsonschema-form/commit/28ca0db24abcc57802e024996eef211a36b5fd78), [`763679f`](https://github.com/x0k/svelte-jsonschema-form/commit/763679fccd8bdd5236e4f15259f76edd280b72d8), [`ca9f9ef`](https://github.com/x0k/svelte-jsonschema-form/commit/ca9f9ef4afbbbd0cbf2c30a98ba9c86d71fc497a), [`5f058fe`](https://github.com/x0k/svelte-jsonschema-form/commit/5f058fe4dcb7c2ab4fee891374d8e727bcdb0b2c), [`bffcb8c`](https://github.com/x0k/svelte-jsonschema-form/commit/bffcb8c67fda2fec965846bac3d4da9569e15e39), [`725e93a`](https://github.com/x0k/svelte-jsonschema-form/commit/725e93a43d07303a6952b4ed3e44b96c6afe8f39), [`bd3b935`](https://github.com/x0k/svelte-jsonschema-form/commit/bd3b935c4b05b7b192c182bd80f9023a0b24af3c), [`b0c3daa`](https://github.com/x0k/svelte-jsonschema-form/commit/b0c3daaddc7d747e70c140924f1b0ea606cd880b), [`419d57c`](https://github.com/x0k/svelte-jsonschema-form/commit/419d57c7bf633b1e139c24fedcd2e2ee91ef6444), [`4470869`](https://github.com/x0k/svelte-jsonschema-form/commit/4470869122547638546739ca5bc8de54afba2bbf), [`a209a66`](https://github.com/x0k/svelte-jsonschema-form/commit/a209a667d91642edf6ec75d755c4bd1f022a267b), [`9cae983`](https://github.com/x0k/svelte-jsonschema-form/commit/9cae983d9651fd76c2aed52cac87ef5b9d6483c3), [`4ba48ec`](https://github.com/x0k/svelte-jsonschema-form/commit/4ba48ec3bd67f1e3c1c57a38011912c02378a1eb)]:
  - @sjsf/ajv8-validator@1.7.0
  - @sjsf/zod-validator@1.7.0
  - @sjsf/form@1.7.0
  - @sjsf/cfworker-validator@1.7.0
  - @sjsf/shadcn-theme@1.7.0
  - @sjsf/daisyui-theme@1.7.0
  - @sjsf/flowbite-theme@1.7.0
  - @sjsf/skeleton-theme@1.7.0
  - @sjsf/sveltekit@1.7.0

## 1.3.1

### Patch Changes

- Updated dependencies [[`753a8bd`](https://github.com/x0k/svelte-jsonschema-form/commit/753a8bde50408a02f6ec5b77e1bc85f9a599fae3)]:
  - @sjsf/form@1.6.1
  - @sjsf/ajv8-validator@1.6.1
  - @sjsf/daisyui-theme@1.6.1
  - @sjsf/flowbite-theme@1.6.1
  - @sjsf/shadcn-theme@1.6.1
  - @sjsf/skeleton-theme@1.6.1
  - @sjsf/sveltekit@1.6.1
  - @sjsf/zod-integration@1.6.1

## 1.3.0

### Minor Changes

- Add multiple forms guide ([#28](https://github.com/x0k/svelte-jsonschema-form/pull/28))

- Add SvelteKit integration page ([#28](https://github.com/x0k/svelte-jsonschema-form/pull/28))

### Patch Changes

- Updated dependencies [[`7d47974`](https://github.com/x0k/svelte-jsonschema-form/commit/7d479742b4a6e3dc65ac1d5317091f5ffc49e097), [`665d9b4`](https://github.com/x0k/svelte-jsonschema-form/commit/665d9b4338f2e70a62c1a06057af7e5c68c50b7e), [`5d84164`](https://github.com/x0k/svelte-jsonschema-form/commit/5d841645f9ddb5f08164805c7fea9acdc4b287f0), [`4c6322c`](https://github.com/x0k/svelte-jsonschema-form/commit/4c6322c4b1c09a15890146f66a15db1f47120ccf)]:
  - @sjsf/form@1.6.0
  - @sjsf/sveltekit@1.6.0
  - @sjsf/ajv8-validator@1.6.0
  - @sjsf/daisyui-theme@1.6.0
  - @sjsf/flowbite-theme@1.6.0
  - @sjsf/shadcn-theme@1.6.0
  - @sjsf/skeleton-theme@1.6.0
  - @sjsf/zod-integration@1.6.0

## 1.2.1

### Patch Changes

- Updated dependencies [[`d8b4211`](https://github.com/x0k/svelte-jsonschema-form/commit/d8b421173cb2226b82f33a5f78a84c3fca075918)]:
  - @sjsf/form@1.5.1
  - @sjsf/ajv8-validator@1.5.1
  - @sjsf/daisyui-theme@1.5.1
  - @sjsf/flowbite-theme@1.5.1
  - @sjsf/shadcn-theme@1.5.1
  - @sjsf/skeleton-theme@1.5.1
  - @sjsf/zod-integration@1.5.1

## 1.2.0

### Minor Changes

- [#26](https://github.com/x0k/svelte-jsonschema-form/pull/26) [`fbb032d`](https://github.com/x0k/svelte-jsonschema-form/commit/fbb032ddc6b9072a02cd6f05679ab15f3aa17738) Thanks [@x0k](https://github.com/x0k)! - Add Zod integration guide

- [#26](https://github.com/x0k/svelte-jsonschema-form/pull/26) [`696b641`](https://github.com/x0k/svelte-jsonschema-form/commit/696b641923e7b94f41dc8aca659d9bd0a74f4690) Thanks [@x0k](https://github.com/x0k)! - Add `preventDataLoss` guide

### Patch Changes

- Updated dependencies [[`7553e6e`](https://github.com/x0k/svelte-jsonschema-form/commit/7553e6e108feb60025800e2e0290273db51f3684), [`699362f`](https://github.com/x0k/svelte-jsonschema-form/commit/699362fd1ab96efd78f1ee08374630aab4ab2b5c), [`c75aa31`](https://github.com/x0k/svelte-jsonschema-form/commit/c75aa31735b7e5bc27ca4a5203339dd4a43cec3d), [`fbb032d`](https://github.com/x0k/svelte-jsonschema-form/commit/fbb032ddc6b9072a02cd6f05679ab15f3aa17738), [`34b2481`](https://github.com/x0k/svelte-jsonschema-form/commit/34b2481db20a8c633a0317a41a4b4793ac3946fc), [`385b636`](https://github.com/x0k/svelte-jsonschema-form/commit/385b6369cca368be64c9616fb85fe3c247183439), [`89a3e04`](https://github.com/x0k/svelte-jsonschema-form/commit/89a3e045206de84ab9fc76f0d2c3125ad26ad105), [`dad20e1`](https://github.com/x0k/svelte-jsonschema-form/commit/dad20e122cb3cfead93e42acf44ea6a6b9d417ec), [`a6606d1`](https://github.com/x0k/svelte-jsonschema-form/commit/a6606d1bae97d7c229b6eaed59ce45201e617ebe), [`ad5df20`](https://github.com/x0k/svelte-jsonschema-form/commit/ad5df2045b771745d1cacadafe5551bd46f1a32e), [`0084022`](https://github.com/x0k/svelte-jsonschema-form/commit/0084022fb6e0c3176f76c8bc9579af8b133ef19b)]:
  - @sjsf/ajv8-validator@1.5.0
  - @sjsf/skeleton-theme@1.5.0
  - @sjsf/form@1.5.0
  - @sjsf/zod-integration@1.5.0
  - @sjsf/shadcn-theme@1.5.0
  - @sjsf/daisyui-theme@1.5.0
  - @sjsf/flowbite-theme@1.5.0

## 1.1.0

### Minor Changes

- [#24](https://github.com/x0k/svelte-jsonschema-form/pull/24) [`71d6cbf`](https://github.com/x0k/svelte-jsonschema-form/commit/71d6cbf81e07c99359e06e00936e645414cd8211) Thanks [@x0k](https://github.com/x0k)! - Add generic backend integration guide

### Patch Changes

- Updated dependencies [[`a786e8f`](https://github.com/x0k/svelte-jsonschema-form/commit/a786e8fb4d03bb4e29449c261d7d70828f44686c), [`56a406a`](https://github.com/x0k/svelte-jsonschema-form/commit/56a406a177adcd22b6e468522cfee7c5d483abb4), [`5ac9c3f`](https://github.com/x0k/svelte-jsonschema-form/commit/5ac9c3f500f050fdafea9712c17fb83915c4b289), [`d0d7d36`](https://github.com/x0k/svelte-jsonschema-form/commit/d0d7d365264828e1daf38eb56db834b04b9f6a03), [`aed9889`](https://github.com/x0k/svelte-jsonschema-form/commit/aed9889350602594187c1e896e2c9dfdc0645030)]:
  - @sjsf/ajv8-validator@1.4.0
  - @sjsf/form@1.4.0
  - @sjsf/daisyui-theme@1.4.0
  - @sjsf/flowbite-theme@1.4.0
  - @sjsf/shadcn-theme@1.4.0
  - @sjsf/skeleton-theme@1.4.0

## 1.0.5

### Patch Changes

- Updated dependencies [[`23f37ab`](https://github.com/x0k/svelte-jsonschema-form/commit/23f37abf7b928bfef45a45ab4a902660a139bfcd), [`b88b944`](https://github.com/x0k/svelte-jsonschema-form/commit/b88b944629b7b60ea1063c9b580831d0d1676875), [`fe35ad2`](https://github.com/x0k/svelte-jsonschema-form/commit/fe35ad2e4a557e4904a055558f10a86319e4ee79), [`6144b9a`](https://github.com/x0k/svelte-jsonschema-form/commit/6144b9a3583cdf68ba240f663d5d3b6d15cea9d6), [`13a1beb`](https://github.com/x0k/svelte-jsonschema-form/commit/13a1bebd2ecd6cd84e7b8378aa8a713e7db5365c), [`e2c9d61`](https://github.com/x0k/svelte-jsonschema-form/commit/e2c9d61023bef189ee270076776eebc83bef0499), [`b5a9529`](https://github.com/x0k/svelte-jsonschema-form/commit/b5a9529bfc582e48aa0da2a6df23a61059f11bc6), [`59e67f7`](https://github.com/x0k/svelte-jsonschema-form/commit/59e67f726e8065d8774d080b12d1f6eff90dda61), [`19b91f4`](https://github.com/x0k/svelte-jsonschema-form/commit/19b91f48296ebb6f735a2abc06fdb51831a71e15), [`615c5b6`](https://github.com/x0k/svelte-jsonschema-form/commit/615c5b68c792ae9612c47f24371f732fd1733906), [`2b6cc01`](https://github.com/x0k/svelte-jsonschema-form/commit/2b6cc01fbc354ecd88ef82c12cb9c33da6cbbea2)]:
  - @sjsf/form@1.3.0
  - @sjsf/shadcn-theme@1.3.0
  - @sjsf/flowbite-theme@1.3.0
  - @sjsf/skeleton-theme@1.3.0
  - @sjsf/daisyui-theme@1.3.0
  - @sjsf/ajv8-validator@1.3.0

## 1.0.4

### Patch Changes

- Updated dependencies [[`c80ec86`](https://github.com/x0k/svelte-jsonschema-form/commit/c80ec86740ca536e948280036e2ecf85164334ca), [`41980fd`](https://github.com/x0k/svelte-jsonschema-form/commit/41980fd7e8d68b603c8311ada162874724b8e2f1), [`1a1bfb2`](https://github.com/x0k/svelte-jsonschema-form/commit/1a1bfb2c46b5d515a4649073aeef2bc57292fded)]:
  - @sjsf/form@1.2.0
  - @sjsf/flowbite-icons@1.2.0
  - @sjsf/flowbite-theme@1.2.0
  - @sjsf/skeleton-theme@1.2.0
  - @sjsf/daisyui-theme@1.2.0
  - @sjsf/lucide-icons@1.2.0
  - @sjsf/shadcn-theme@1.2.0
  - @sjsf/ajv8-validator@1.2.0

## 1.0.3

### Patch Changes

- Updated dependencies [[`4f8c576`](https://github.com/x0k/svelte-jsonschema-form/commit/4f8c576d6e666b3e091b3e7581552534eb14dae8)]:
  - @sjsf/form@1.1.2
  - @sjsf/ajv8-validator@1.1.2
  - @sjsf/daisyui-theme@1.1.2
  - @sjsf/flowbite-icons@1.1.2
  - @sjsf/flowbite-theme@1.1.2
  - @sjsf/lucide-icons@1.1.2
  - @sjsf/skeleton-theme@1.1.2

## 1.0.2

### Patch Changes

- [`985b1ce`](https://github.com/x0k/svelte-jsonschema-form/commit/985b1ceb1f2a4c5db87f29a559be6d0a143073d2) Thanks [@x0k](https://github.com/x0k)! - Simplify `Merger` type

- Updated dependencies [[`985b1ce`](https://github.com/x0k/svelte-jsonschema-form/commit/985b1ceb1f2a4c5db87f29a559be6d0a143073d2)]:
  - @sjsf/form@1.1.1
  - @sjsf/ajv8-validator@1.1.1
  - @sjsf/daisyui-theme@1.1.1
  - @sjsf/flowbite-icons@1.1.1
  - @sjsf/flowbite-theme@1.1.1
  - @sjsf/lucide-icons@1.1.1
  - @sjsf/skeleton-theme@1.1.1

## 1.0.1

### Patch Changes

- [`6ebc4a1`](https://github.com/x0k/svelte-jsonschema-form/commit/6ebc4a178997a7177f5459f03230b8b263f20b05) Thanks [@x0k](https://github.com/x0k)! - Add `Merger` page, replace deprecated methods

- Updated dependencies [[`67ff48c`](https://github.com/x0k/svelte-jsonschema-form/commit/67ff48cab5055a0167bde46b316d5f6f85f79279), [`81b6952`](https://github.com/x0k/svelte-jsonschema-form/commit/81b69526ac9fd29d10007c25140b954dc1aecfef), [`2e08cd4`](https://github.com/x0k/svelte-jsonschema-form/commit/2e08cd4c52cd42fcb082d16175adb991643699ed), [`26a1f69`](https://github.com/x0k/svelte-jsonschema-form/commit/26a1f69b52c2b2d4dcf803e7bc3ea35671750af7)]:
  - @sjsf/form@1.1.0
  - @sjsf/ajv8-validator@1.1.0
  - @sjsf/daisyui-theme@1.1.0
  - @sjsf/flowbite-icons@1.1.0
  - @sjsf/flowbite-theme@1.1.0
  - @sjsf/lucide-icons@1.1.0
  - @sjsf/skeleton-theme@1.1.0

## 1.0.0

### Major Changes

- [`8d51c45`](https://github.com/x0k/svelte-jsonschema-form/commit/8d51c458acbb3b5299adb2467e47bff78524e895) Thanks [@x0k](https://github.com/x0k)! - Bump deps (Svelte 5)

### Patch Changes

- Updated dependencies [[`49e353f`](https://github.com/x0k/svelte-jsonschema-form/commit/49e353fe6b7578d078155a22e82651f4e9a08fea), [`8d51c45`](https://github.com/x0k/svelte-jsonschema-form/commit/8d51c458acbb3b5299adb2467e47bff78524e895)]:
  - @sjsf/form@1.0.0
  - @sjsf/flowbite-icons@1.0.0
  - @sjsf/flowbite-theme@1.0.0
  - @sjsf/skeleton-theme@1.0.0
  - @sjsf/daisyui-theme@1.0.0
  - @sjsf/lucide-icons@1.0.0
  - @sjsf/ajv8-validator@1.0.0

## 0.0.14

### Patch Changes

- [`e71c9d4`](https://github.com/x0k/svelte-jsonschema-form/commit/e71c9d4d43f6e0c1fafee59939fbb4db72db39e7) Thanks [@x0k](https://github.com/x0k)! - Add `omitExtraData` docs

- Updated dependencies [[`080092c`](https://github.com/x0k/svelte-jsonschema-form/commit/080092c53755428e8e9a210ed8e125423c73f7df)]:
  - @sjsf/form@0.2.7
  - @sjsf/ajv8-validator@0.2.7
  - @sjsf/daisyui-theme@0.2.7
  - @sjsf/flowbite-icons@0.2.7
  - @sjsf/flowbite-theme@0.2.7
  - @sjsf/lucide-icons@0.2.7
  - @sjsf/skeleton-theme@0.2.7

## 0.0.13

### Patch Changes

- [`5a0e254`](https://github.com/x0k/svelte-jsonschema-form/commit/5a0e2546fc1149cecf7ec82c6bc9c834cd4f7abf) Thanks [@x0k](https://github.com/x0k)! - Add `Form base`, `State transformation` and `Handlers` sections

- Updated dependencies [[`607a3c3`](https://github.com/x0k/svelte-jsonschema-form/commit/607a3c3071d5cc8060ae9eb998ab88ee14970dde), [`63293f8`](https://github.com/x0k/svelte-jsonschema-form/commit/63293f802c7e92c646addfe3dec69906f7f77217)]:
  - @sjsf/daisyui-theme@0.2.6
  - @sjsf/flowbite-theme@0.2.6
  - @sjsf/form@0.2.6
  - @sjsf/skeleton-theme@0.2.6
  - @sjsf/ajv8-validator@0.2.6
  - @sjsf/flowbite-icons@0.2.6
  - @sjsf/lucide-icons@0.2.6

## 0.0.12

### Patch Changes

- Updated dependencies [[`030cf41`](https://github.com/x0k/svelte-jsonschema-form/commit/030cf419388411f57d2bdc5ec8e0305bc4008322), [`6bfbe88`](https://github.com/x0k/svelte-jsonschema-form/commit/6bfbe88253a231c4d0e55631059edd3ea4a60c70)]:
  - @sjsf/form@0.2.5
  - @sjsf/ajv8-validator@0.2.5
  - @sjsf/daisyui-theme@0.2.5
  - @sjsf/flowbite-icons@0.2.5
  - @sjsf/flowbite-theme@0.2.5
  - @sjsf/lucide-icons@0.2.5
  - @sjsf/skeleton-theme@0.2.5

## 0.0.11

### Patch Changes

- Updated dependencies [[`2e93326`](https://github.com/x0k/svelte-jsonschema-form/commit/2e93326f73c0a1181ef4abadadc04bf86f778044)]:
  - @sjsf/form@0.2.4
  - @sjsf/ajv8-validator@0.2.4
  - @sjsf/daisyui-theme@0.2.4
  - @sjsf/flowbite-icons@0.2.4
  - @sjsf/flowbite-theme@0.2.4
  - @sjsf/lucide-icons@0.2.4
  - @sjsf/skeleton-theme@0.2.4

## 0.0.10

### Patch Changes

- [`47193c8`](https://github.com/x0k/svelte-jsonschema-form/commit/47193c87bfbd2c70b6295aa435e551cc95516f58) Thanks [@x0k](https://github.com/x0k)! - Update install instructions

- Updated dependencies [[`6f33fcd`](https://github.com/x0k/svelte-jsonschema-form/commit/6f33fcd6c53305a790890e85ba11e0214607876b), [`47193c8`](https://github.com/x0k/svelte-jsonschema-form/commit/47193c87bfbd2c70b6295aa435e551cc95516f58)]:
  - @sjsf/flowbite-icons@0.2.3
  - @sjsf/flowbite-theme@0.2.3
  - @sjsf/skeleton-theme@0.2.3
  - @sjsf/daisyui-theme@0.2.3
  - @sjsf/lucide-icons@0.2.3
  - @sjsf/ajv8-validator@0.2.3
  - @sjsf/form@0.2.3

## 0.0.9

### Patch Changes

- [`12ef6f1`](https://github.com/x0k/svelte-jsonschema-form/commit/12ef6f1ed8551c078cefdbac6a1ec6a08104a4f7) Thanks [@x0k](https://github.com/x0k)! - Add `Labels and icons` section

- [`337d3d7`](https://github.com/x0k/svelte-jsonschema-form/commit/337d3d74f479b5164df66f4a8344958e1befc146) Thanks [@x0k](https://github.com/x0k)! - Add `Programmatic control` section

- Updated dependencies [[`0a4bad3`](https://github.com/x0k/svelte-jsonschema-form/commit/0a4bad3d218bd5d30f14aa9349149dcca42e40f2)]:
  - @sjsf/form@0.2.2
  - @sjsf/ajv8-validator@0.2.2
  - @sjsf/daisyui-theme@0.2.2
  - @sjsf/flowbite-icons@0.2.2
  - @sjsf/flowbite-theme@0.2.2
  - @sjsf/lucide-icons@0.2.2
  - @sjsf/skeleton-theme@0.2.2

## 0.0.8

### Patch Changes

- [`b61f8fe`](https://github.com/x0k/svelte-jsonschema-form/commit/b61f8fe699ed52d9a6c061952444a038edda0081) Thanks [@x0k](https://github.com/x0k)! - Improve usage example

- [`d004016`](https://github.com/x0k/svelte-jsonschema-form/commit/d004016218564202e11f74349e55b6aa156f8e1c) Thanks [@x0k](https://github.com/x0k)! - Add skeleton-theme package

- Updated dependencies [[`5fa3131`](https://github.com/x0k/svelte-jsonschema-form/commit/5fa31313fa4aef7db4c0fb9c159166729a2a3933), [`2003fcd`](https://github.com/x0k/svelte-jsonschema-form/commit/2003fcdeecb859ec6865c2480f14b353d1c8af7d), [`ea4180f`](https://github.com/x0k/svelte-jsonschema-form/commit/ea4180ffd848be1064b2c13e621f7ef0215cebaa), [`b89983a`](https://github.com/x0k/svelte-jsonschema-form/commit/b89983a095d956f025f6e58546027219ee05678c), [`d004016`](https://github.com/x0k/svelte-jsonschema-form/commit/d004016218564202e11f74349e55b6aa156f8e1c), [`2dd6c35`](https://github.com/x0k/svelte-jsonschema-form/commit/2dd6c352bf6a3018c8ff0593403860260e1a2ee0), [`da81bf8`](https://github.com/x0k/svelte-jsonschema-form/commit/da81bf838b24fd4c1edc3c3af01f3afc160b8018), [`339f9be`](https://github.com/x0k/svelte-jsonschema-form/commit/339f9be504d0866fd69a1628adb5dc5739009744), [`77a8906`](https://github.com/x0k/svelte-jsonschema-form/commit/77a8906b68526e3aab82c762d8c18790f9687eb2)]:
  - @sjsf/lucide-icons@0.2.1
  - @sjsf/form@0.2.1
  - @sjsf/daisyui-theme@0.2.1
  - @sjsf/flowbite-theme@0.2.1
  - @sjsf/skeleton-theme@0.2.1
  - @sjsf/flowbite-icons@0.2.1
  - @sjsf/ajv8-validator@0.2.1

## 0.0.7

### Patch Changes

- [`d36a76c`](https://github.com/x0k/svelte-jsonschema-form/commit/d36a76c157305e4a62eccc710e5b8f45fa13dbe0) Thanks [@x0k](https://github.com/x0k)! - Remove form `readonly` attribute (use `inert` instead)

- [`2bb3774`](https://github.com/x0k/svelte-jsonschema-form/commit/2bb37743b1e33b8b34f8b45f8050c6a7c14516fc) Thanks [@x0k](https://github.com/x0k)! - Add errors list guide

- [`0851037`](https://github.com/x0k/svelte-jsonschema-form/commit/08510374dffdb28da7dd78d66e4a1f569570c47e) Thanks [@x0k](https://github.com/x0k)! - Add themes demo

- [`648804e`](https://github.com/x0k/svelte-jsonschema-form/commit/648804ed422ff610ba20ca4947f4bbae9fda8ac4) Thanks [@x0k](https://github.com/x0k)! - Update custom form guide

- Updated dependencies [[`d36a76c`](https://github.com/x0k/svelte-jsonschema-form/commit/d36a76c157305e4a62eccc710e5b8f45fa13dbe0)]:
  - @sjsf/form@0.2.0
  - @sjsf/flowbite-theme@0.2.0
  - @sjsf/daisyui-theme@0.2.0
  - @sjsf/ajv8-validator@0.2.0

## 0.0.6

### Patch Changes

- Updated dependencies [[`ea62b7c`](https://github.com/x0k/svelte-jsonschema-form/commit/ea62b7c8d40d4f8b4e5440c28fd9d81f2201b3ec), [`edc5643`](https://github.com/x0k/svelte-jsonschema-form/commit/edc5643f305a6b40bf0875d9ab5e53e439d0f3bb), [`3ce6404`](https://github.com/x0k/svelte-jsonschema-form/commit/3ce640406b1000be4097f2f08f21f63caee191e2)]:
  - @sjsf/form@0.1.0
  - @sjsf/ajv8-validator@0.1.0

## 0.0.5

### Patch Changes

- [`cc9055d`](https://github.com/x0k/svelte-jsonschema-form/commit/cc9055d86012d1ee71968e6b86cbdf8f6247130a) Thanks [@x0k](https://github.com/x0k)! - Flowbite-svelte theme release

- Updated dependencies [[`c0cba76`](https://github.com/x0k/svelte-jsonschema-form/commit/c0cba768c867177b9414c3e79c906bf630e72a76)]:
  - @sjsf/form@0.0.6
  - @sjsf/ajv8-validator@0.0.6

## 0.0.4

### Patch Changes

- [`34042fa`](https://github.com/x0k/svelte-jsonschema-form/commit/34042fa48212bba5154c60bcdcfa3ffef6d66d82) Thanks [@x0k](https://github.com/x0k)! - Add `focusOnFirstError` feature

- [`24d1dd5`](https://github.com/x0k/svelte-jsonschema-form/commit/24d1dd576e3559a16c4fd03a71dde41e92f99d9c) Thanks [@x0k](https://github.com/x0k)! - Add widgets customization page

- [`e718abb`](https://github.com/x0k/svelte-jsonschema-form/commit/e718abb2e351ee347bed8416b52e4ee1a6eb29f6) Thanks [@x0k](https://github.com/x0k)! - Themes page

- Updated dependencies [[`34042fa`](https://github.com/x0k/svelte-jsonschema-form/commit/34042fa48212bba5154c60bcdcfa3ffef6d66d82)]:
  - @sjsf/form@0.0.5
  - @sjsf/ajv8-validator@0.0.5

## 0.0.3

### Patch Changes

- Updated dependencies [[`8c337bb`](https://github.com/x0k/svelte-jsonschema-form/commit/8c337bb551090e0ce6af0ded6007fb3c80df8363), [`ae990a7`](https://github.com/x0k/svelte-jsonschema-form/commit/ae990a72ace82096e071a5615f477091ec2dc4b5), [`f910d77`](https://github.com/x0k/svelte-jsonschema-form/commit/f910d77a5b758edced36b366d025ddf11cf5ce2a), [`7d0cd8a`](https://github.com/x0k/svelte-jsonschema-form/commit/7d0cd8a1235d330d6d1e1efba2ed5ff8ee273a0a)]:
  - @sjsf/form@0.0.4
  - @sjsf/ajv8-validator@0.0.4

## 0.0.2

### Patch Changes

- Updated dependencies [[`6393f13`](https://github.com/x0k/svelte-jsonschema-form/commit/6393f13af1567c6940b1d873936753afb5da68b9), [`37c116b`](https://github.com/x0k/svelte-jsonschema-form/commit/37c116b64d37f80bb408a6dc3a18952ff8f83dfb)]:
  - @sjsf/ajv8-validator@0.0.3
  - @sjsf/form@0.0.3

## 0.0.1

### Patch Changes

- Updated dependencies [[`f84af68`](https://github.com/x0k/svelte-jsonschema-form/commit/f84af687d8006dd938f1c9dfc339c01396f2ee08)]:
  - @sjsf/ajv8-validator@0.0.2
  - @sjsf/form@0.0.2
