"use client";

import { CodeNode } from "@lexical/code-core";
import { createClientFeature } from "@payloadcms/richtext-lexical/client";

export const CodeFeatureClient = createClientFeature({ nodes: [CodeNode] });
