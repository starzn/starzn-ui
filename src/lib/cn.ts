import { createCn } from "cn/config";

// Consumer classes have their own CSS. Cross-prefix overrides use cascade layers.
export const cn: ReturnType<typeof createCn> = createCn({ prefix: "starzn" });
