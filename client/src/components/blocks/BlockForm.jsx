import {
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  createBlock,
} from "../../api/blockApi";

const BlockForm = ({
  refreshBlocks,
}) => {
  const [formData, setFormData] =
    useState({
      name: "",
      type: "",
      description: "",
      estimatedArea: "",
      techNode: "",
      complexity: "Simple",
      baseHours: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      await createBlock(
        formData
      );

      toast.success(
        "Workflow block created successfully"
      );

      refreshBlocks();

      setFormData({
        name: "",
        type: "",
        description: "",
        estimatedArea: "",
        techNode: "",
        complexity:
          "Simple",
        baseHours: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Failed to create block"
      );
    }
  };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="card"
      style={{
        display: "flex",

        flexDirection:
          "column",

        gap: "14px",

        marginTop: "20px",
      }}
    >
      <input
        name="name"
        placeholder="Block Name"
        value={
          formData.name
        }
        onChange={
          handleChange
        }
      />

      <input
        name="type"
        placeholder="Block Type"
        value={
          formData.type
        }
        onChange={
          handleChange
        }
      />

      <textarea
        name="description"
        placeholder="Workflow Description"
        value={
          formData.description
        }
        onChange={
          handleChange
        }
        style={{
          minHeight:
            "100px",

          resize:
            "vertical",
        }}
      />

      <input
        name="estimatedArea"
        placeholder="Estimated Area"
        value={
          formData.estimatedArea
        }
        onChange={
          handleChange
        }
      />

      <input
        name="techNode"
        placeholder="Technology Node (e.g. 7nm)"
        value={
          formData.techNode
        }
        onChange={
          handleChange
        }
      />

      <select
        name="complexity"
        value={
          formData.complexity
        }
        onChange={
          handleChange
        }
      >
        <option>
          Simple
        </option>

        <option>
          Medium
        </option>

        <option>
          Complex
        </option>

        <option>
          Critical
        </option>
      </select>

      <input
        name="baseHours"
        placeholder="Base Hours"
        value={
          formData.baseHours
        }
        onChange={
          handleChange
        }
      />

      <button
        type="submit"
        style={{
          marginTop: "6px",

          background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",

          color:
            "white",

          border:
            "none",

          padding:
            "14px",

          borderRadius:
            "14px",

          fontWeight:
            "700",

          fontSize:
            "15px",

          cursor:
            "pointer",

          transition:
            "0.2s ease",
        }}
      >
        Create Workflow Block
      </button>
    </form>
  );
};

export default BlockForm;