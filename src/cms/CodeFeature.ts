import { CodeNode } from "@lexical/code-core";
import { createNode, createServerFeature } from "@payloadcms/richtext-lexical";

export const CodeFeature = createServerFeature({
  key: "editorialCode",
  feature: { ClientFeature: "./cms/CodeFeature.client#CodeFeatureClient", nodes: [createNode({ node: CodeNode })] },
});
