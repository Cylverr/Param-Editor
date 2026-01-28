import React from "react";

/** * --- Types ---
 */
interface Param {
  id: number;
  name: string;
  type: "string"; // Easily extendable to 'number' | 'select' etc.
}

interface ParamValue {
  paramId: number;
  value: string;
}

interface Model {
  paramValues: ParamValue[];
}

interface Props {
  params: Param[];
  model: Model;
}

interface State {
  paramValues: Map<number, string>;
}

/**
 * --- ParamEditor Component ---
 */
class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    // Initialize state from model.paramValues for O(1) lookup during render
    const initialMap = new Map<number, string>();
    props.model.paramValues.forEach((pv) => {
      initialMap.set(pv.paramId, pv.value);
    });

    this.state = {
      paramValues: initialMap,
    };
  }

  // Handle change for specific paramId
  private handleParamChange = (paramId: number, value: string) => {
    this.setState((prevState) => {
      const newMap = new Map(prevState.paramValues);
      newMap.set(paramId, value);
      return { paramValues: newMap };
    });
  };

  /**
   * Public method to retrieve the current Model state.
   */
  public getModel(): Model {
    const { paramValues } = this.state;
    const resultValues: ParamValue[] = [];

    paramValues.forEach((value, paramId) => {
      resultValues.push({ paramId, value });
    });

    return { paramValues: resultValues };
  }

  render() {
    const { params } = this.props;
    const { paramValues } = this.state;

    return (
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h2 style={{ marginBottom: "20px" }}>Model Editor</h2>
        {params.map((param) => (
          <div
            key={param.id}
            style={{
              display: "flex",
              marginBottom: "10px",
              alignItems: "center",
            }}
          >
            <label
              htmlFor={`param-${param.id}`}
              style={{ width: "150px", fontWeight: "bold" }}
            >
              {param.name}
            </label>

            {/* Extensible Input Logic: We could switch on param.type here */}
            {param.type === "string" && (
              <input
                id={`param-${param.id}`}
                type="text"
                value={paramValues.get(param.id) || ""}
                onChange={(e) =>
                  this.handleParamChange(param.id, e.target.value)
                }
                style={{
                  flex: 1,
                  padding: "5px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
              />
            )}
          </div>
        ))}
      </div>
    );
  }
}

export default ParamEditor;
export type { Param, Model, ParamValue };
