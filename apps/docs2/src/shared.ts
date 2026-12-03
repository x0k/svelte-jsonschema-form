import type { StarlightIcon } from "@astrojs/starlight/types";
import {
  externalValidatorPackage,
  formPackage,
  isInternalValidator,
  isLabTheme,
  isLegacyTheme,
  isSubTheme,
  isTheme,
  isThemeExtension,
  isValidator,
  optionalPackageName,
  sveltekitPackage,
  sveltekit3Package,
  themePackage,
  themeParent,
  themes,
  type Generated,
  type Package,
} from "meta";

export function* actualThemes() {
  for (const t of themes()) {
    if (isLegacyTheme(t) || isThemeExtension(t) || isLabTheme(t)) {
      continue;
    }
    yield t;
  }
}

export type ActualTheme = Generated<typeof actualThemes>;

export const PKG_MANGERS = ["npm", "pnpm", "yarn", "bun", "deno"] as const;

export type PackageManager = (typeof PKG_MANGERS)[number];

export const PKG_MANGER_ICONS: Record<PackageManager, StarlightIcon> = {
  npm: "seti:npm",
  yarn: "seti:yarn",
  pnpm: "pnpm",
  bun: "bun",
  deno: "deno",
};

function getPackageByCodeName(n: string) {
  switch (true) {
    case n === "form":
      return formPackage;
    case n === "sveltekit":
      return sveltekitPackage;
    case n === "sveltekit3":
      return sveltekit3Package;
    case isTheme(n):
      return themePackage(n);
    case isSubTheme(n):
      return themePackage(themeParent(n));
    case isValidator(n):
      return isInternalValidator(n) ? formPackage : externalValidatorPackage(n);
  }
}

export function isValidPackageCodeName(name: string) {
  return getPackageByCodeName(name) !== undefined;
}

export function getPackageMetadataByCodeName(pkgCodeName: string) {
  const pkg = getPackageByCodeName(pkgCodeName);
  if (!pkg) {
    throw new Error(`Unknown package: "${pkgCodeName}"`);
  }
  const unscoped =
    pkg.name[0] === "@" ? pkg.name.replace(/@.*?\//, "") : pkg.name;
  return {
    version: pkg.version,
    npmUrl: `https://www.npmjs.com/package/${pkg.name}`,
    npmxUrl: `https://npmx.dev/package/${pkg.name}`,
    githubUrl: `https://github.com/x0k/svelte-jsonschema-form/tree/main/${pkg.directory}`,
    changelogPath: `changelogs/${unscoped}`,
  };
}

const allowedOptionalDeps = new Set([
  optionalPackageName("cally"),
  optionalPackageName("internationalizedDate"),
  optionalPackageName("skeletonSvelte"),
]);

function* packageInstallPackages(pkg: Package) {
  yield pkg;
  for (const d of pkg.dependencies) {
    if (!d.optional || !allowedOptionalDeps.has(d.name)) {
      continue;
    }
    yield d;
  }
}

export function getPackageDependencies(pkg: Package) {
  return Array.from(packageInstallPackages(pkg))
    .map((p) => p.name)
    .join(" ");
}
