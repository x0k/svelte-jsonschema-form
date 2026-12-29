{
  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-26.11";
    nixpkgs-unstable.url = "github:nixos/nixpkgs?ref=nixos-unstable";
    playwright = {
      url = "github:pietdevries94/playwright-web-flake/1.66.1";
      # Build the browsers against this repo's nixpkgs so their
      # interpreter/glibc matches the rest of the shell.
      inputs.nixpkgs.follows = "nixpkgs";
    };
    mk.url = "github:x0k/mk";
  };
  outputs =
    {
      self,
      nixpkgs,
      nixpkgs-unstable,
      mk,
      playwright,
    }:
    let
      system = "x86_64-linux";
      overlay = final: prev: {
        inherit (playwright.packages.${system}) playwright-test playwright-driver;
      };
      pkgs = import nixpkgs {
        inherit system;
        overlays = [ overlay ];
      };
      unstablePkgs = import nixpkgs-unstable {
        inherit system;
      };
      playwright-browsers = (
        pkgs.playwright-driver.browsers.override {
          withWebkit = false;
        }
      );
    in
    {
      devShells.${system} = {
        default = pkgs.mkShell {
          nativeBuildInputs = [
            playwright-browsers
          ];
          buildInputs = [
            mk.packages.${system}.default
            pkgs.nodejs_26
            unstablePkgs.pnpm_12
          ];
          shellHook = ''
            export PLAYWRIGHT_BROWSERS_PATH=${playwright-browsers}
            # Playwright browsers are fully patchelfed against this shell's
            # closures; an inherited LD_LIBRARY_PATH (e.g. from the desktop
            # session or stdenv) would shadow their libraries with
            # incompatible ones and break chromium launches.
            unset LD_LIBRARY_PATH
            source <(COMPLETE=''${SHELL##*/} mk)
          '';
        };
      };
    };
}
