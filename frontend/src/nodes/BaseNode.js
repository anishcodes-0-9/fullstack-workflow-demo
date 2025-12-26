// BaseNode.js
import { Handle, Position } from "reactflow";
import "./nodes.css";

export const BaseNode = ({
  title,
  children,
  inputHandles = [],
  outputHandles = [],
  width = 200,
  height = 80,
  isStart = false,
  isEnd = false,
}) => {
  const classes = [
    "base-node",
    isStart ? "base-node--start" : "",
    isEnd ? "base-node--end" : "",
  ].join(" ");

  return (
    <div className={classes} style={{ width, minHeight: height }}>
      <div className="base-node__title">
        {title}
        {isStart && <span className="base-node__badge">Start</span>}
        {isEnd && <span className="base-node__badge">End</span>}
      </div>

      <div className="base-node__content">{children}</div>

      {inputHandles.map((handleId) => (
        <Handle
          key={handleId}
          type="target"
          position={Position.Left}
          id={handleId}
          className="base-node__handle"
        />
      ))}

      {outputHandles.map((handleId) => (
        <Handle
          key={handleId}
          type="source"
          position={Position.Right}
          id={handleId}
          className="base-node__handle"
        />
      ))}
    </div>
  );
};
