// conditionNode.js
import { BaseNode } from "./BaseNode";

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      inputHandles={[`${id}-value`]}
      outputHandles={[`${id}-true`, `${id}-false`]}
      height={100}
    >
      <span>Conditional branching</span>
    </BaseNode>
  );
};
