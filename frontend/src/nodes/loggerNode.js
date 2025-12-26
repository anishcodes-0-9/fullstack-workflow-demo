// loggerNode.js
import { BaseNode } from "./BaseNode";

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode title="Logger" inputHandles={[`${id}-input`]}>
      <span>Logs pipeline output</span>
    </BaseNode>
  );
};
