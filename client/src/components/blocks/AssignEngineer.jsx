import {
  useEffect,
  useState,
} from "react";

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
      try {
        await assignEngineer(
          blockId,
          selected
        );

        alert(
          "Engineer Assigned"
        );

        refreshBlocks();
      } catch (error) {
        alert(
          error.response.data
            .message
        );
      }
    };

  return (
    <div
      style={{
        marginTop:
          "10px",
      }}
    >
      <select
        onChange={(e) =>
          setSelected(
            e.target.value
          )
        }
      >
        <option>
          Select
          Engineer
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
      >
        Assign
      </button>
    </div>
  );
};

export default AssignEngineer;