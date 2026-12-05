import type { Config } from "./config.js";
import type { FoundationalFieldType } from "./fields.js";

/**
 * The form's field type resolver: decides which foundational field renders a
 * config.
 */
export interface FormResolver {
  /**
   * Returns the foundational field type for `config`.
   */
  getFieldType(config: Config): FoundationalFieldType;
}
