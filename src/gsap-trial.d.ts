declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(target: unknown, vars?: Record<string, unknown>);
    chars: HTMLElement[];
    words: HTMLElement[];
    lines: HTMLElement[];
    revert(): void;
  }
}
