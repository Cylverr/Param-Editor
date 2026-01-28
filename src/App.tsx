import { useRef } from "react";
import ParamEditor from "./ParamEditor";
import type { Param, Model } from "./ParamEditor";

const params: Param[] = [
  { id: 1, name: "Usage", type: "string" },
  { id: 2, name: "Length", type: "string" },
  { id: 3, name: "Material", type: "string" },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: "Everyday" },
    { paramId: 2, value: "Maxi" },
    { paramId: 3, value: "Cotton" },
  ],
};

function App() {
  const editorRef = useRef<ParamEditor>(null);

  const handleLogModel = () => {
    if (editorRef.current) {
      console.log("Current Model:", editorRef.current.getModel());
    }
  };

  return (
    <div
      style={{
        color: "#222",
        backgroundColor: "#fff",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <ParamEditor ref={editorRef} params={params} model={model} />
      <button
        onClick={handleLogModel}
        style={{ marginLeft: "20px", padding: "8px 16px", cursor: "pointer" }}
      >
        Log Model
      </button>
    </div>
  );
}

export default App;
