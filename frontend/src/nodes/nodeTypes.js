// nodeTypes.js
import { InputNode } from "./inputNode";
import { OutputNode } from "./outputNode";
import { LLMNode } from "./llmNode";
import { TextNode } from "./textNode";

import { MathNode } from "./mathNode";
import { DelayNode } from "./delayNode";
import { ConditionNode } from "./conditionNode";
import { MergeNode } from "./mergeNode";
import { LoggerNode } from "./loggerNode";

export const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  math: MathNode,
  delay: DelayNode,
  condition: ConditionNode,
  merge: MergeNode,
  logger: LoggerNode,
};
