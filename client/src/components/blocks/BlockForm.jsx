import {
  useState,
} from "react";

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

      alert(
        "Block Created"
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
      alert(
        error.response.data
          .message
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

        gap: "10px",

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
        placeholder="Type"
        value={
          formData.type
        }
        onChange={
          handleChange
        }
      />

      <textarea
        name="description"
        placeholder="Description"
        value={
          formData.description
        }
        onChange={
          handleChange
        }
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
        placeholder="Tech Node"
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
          marginTop: "10px",
        }}
      >
        Create Block
      </button>
    </form>
  );
};

export default BlockForm;