"use client";

import { hierarchy, HierarchyCircularNode, pack } from "d3-hierarchy";
import { Fragment, FunctionComponent, useMemo, useState } from "react";

const values = [
  ...Array.from({ length: 25 }, () => ({
    asset: `/assets/spinner/avatar${Math.floor(Math.random() * 10) + 1}.png`,
    value: Math.floor(Math.random() * (200 - 10 + 1)) + 10,
    id: Math.random().toString(36).substring(2, 15),
  })),
];

const Bubble: FunctionComponent<{ width: number; height: number }> = ({
  width,
  height,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width * 2} ${height * 2}`}
    >
      <BubbleContent width={width} height={height} />
    </svg>
  );
};
const BubbleContent: FunctionComponent<{ width: number; height: number }> = ({
  width,
  height,
}) => {
  const [hovered, setHovered] = useState<any>(null);
  // Your hierarchical data
  const data = {
    name: "root",
    children: values.map((v) => ({ name: v.asset, value: v.value, id: v.id })),
  };

  const min = values.reduce(
    (acc, v) => Math.min(acc, Number(v.value) || 0),
    Infinity,
  );
  const max = values.reduce(
    (acc, v) => Math.max(acc, Number(v.value) || 0),
    -Infinity,
  );

  // Now you can access positions via packedData.descendants()
  const bubbles = useMemo(() => {
    if (width === 0 || height === 0) return [];
    // Calculate positions
    const root = hierarchy(data).sum((d: any) => d?.value || 0);

    const packLayout = pack()
      .size([width * 2, height * 2])
      .padding(10);

    const packedData = packLayout(root as any);

    const bubbles = packedData.descendants();

    return bubbles;
  }, [values, width, height]);

  const _handleRenderNode = (
    node: HierarchyCircularNode<{
      name: string;
      value: number;
      fontSize: number;
      id: string;
    }>,
  ): React.ReactNode => {
    if (node.children) {
      return (
        <Fragment key={node.data.id}>
          {node.children.map((child) => _handleRenderNode(child))}
        </Fragment>
      );
    }

    return (
      <g transform={`translate(${node.x}, ${node.y})`}>
        <defs>
          <clipPath id={`bubble-clip-${node.data.id}`}>
            <circle r={node.r} cx={0} cy={0} />
          </clipPath>
        </defs>
        <image
          x={-node.r}
          y={-node.r}
          width={node.r * 2}
          height={node.r * 2}
          href={node.data.name}
          clipPath={`url(#bubble-clip-${node.data.id})`}
          style={{ pointerEvents: "none" }}
        />
      </g>
    );
  };

  return <>{bubbles.map((d) => _handleRenderNode(d as any))}</>;
};

export default Bubble;
