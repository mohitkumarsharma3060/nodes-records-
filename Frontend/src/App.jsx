import { useState } from "react";
import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import SubmitButton from "./submit";

function App() {
  const [output, setOutput] =
    useState(null);

  return (
    <div>
      <PipelineToolbar />

      <PipelineUI
        output={output}
      />

      <SubmitButton
        setOutput={
          setOutput
        }
      />
    </div>
  );
}

export default App;