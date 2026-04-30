import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  getEngineers,
} from "../../api/userApi";

import {
  assignEngineer,
} from "../../api/assignmentApi";

const AssignEngineer = ({
  blockId,
  refreshBlocks,
}) => {
  const [engineers,
    setEngineers] =
    useState([]);

  const [selected,
    setSelected] =
    useState("");

  useEffect(() => {
    fetchEngineers();
  }, []);

  const fetchEngineers =
    async () => {
      try {
        const data =
          await getEngineers();

        setEngineers(data);
      } catch (error) {
        console.log(error);
      }
    };

  const handleAssign =
    async () => {
      if (!selected) {
        toast.error(
          "Please select an engineer"
        );

        return;
      }

      try {
        await assignEngineer(
          blockId,
          selected
        );

        toast.success(
          "Engineer assigned successfully"
        );

        setSelected("");

        refreshBlocks();
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Assignment failed"
        );
      }
    };

  return (
    <div
      style={{
        marginTop:
          "10px",

        display:
          "flex",

        flexDirection:
          "column",

        gap: "12px",
      }}
    >
      <select
        value={selected}
        onChange={(e) =>
          setSelected(
            e.target.value
          )
        }
        style={{
          background:
            "#0f172a",

          border:
            "1px solid #334155",

          color:
            "#f8fafc",

          padding:
            "12px 14px",

          borderRadius:
            "12px",

          outline:
            "none",

          fontSize:
            "14px",
        }}
      >
        <option value="">
          Select Engineer
        </option>

        {engineers.map(
          (
            engineer
          ) => (
            <option
              key={
                engineer._id
              }
              value={
                engineer._id
              }
            >
              {
                engineer.name
              }
            </option>
          )
        )}
      </select>

      <button
        onClick={
          handleAssign
        }
        style={{
          background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",

          color:
            "white",

          border:
            "none",

          padding:
            "12px 16px",

          borderRadius:
            "12px",

          fontWeight:
            "700",

          fontSize:
            "14px",

          cursor:
            "pointer",

          transition:
            "0.2s ease",
        }}
      >
        Assign Engineer
      </button>
    </div>
  );
};

export default AssignEngineer;