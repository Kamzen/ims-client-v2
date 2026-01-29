import React from "react";
import { ReactFlow, MiniMap, Controls, Background } from "@xyflow/react";

const elements = [
  { id: "1", type: "input", data: { label: "Invoice Created" }, position: { x: 250, y: 5 } },
  { id: "2", data: { label: "Approval Stage" }, position: { x: 250, y: 100 } },
  { id: "3", data: { label: "Payment Processed" }, position: { x: 250, y: 200 } },
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
];

export default function InvoiceType() {
  return (
    <div style={{ height: "500px", width: "100%" }}>
      <ReactFlow elements={elements}>
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
