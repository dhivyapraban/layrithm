import {
  useContext,
  useEffect,
  useState,
} from "react";

import {
  AuthContext,
} from "../context/AuthContext";

import Navbar from "../components/common/Navbar";

import StatCard from "../components/dashboard/StatCard";

import StatusChart from "../components/dashboard/StatusChart";

import {
  getManagerDashboard,
  getEngineerDashboard,
} from "../api/dashboardApi";

import {
  getBlocks,
} from "../api/blockApi";

import BlockForm from "../components/blocks/BlockForm";

import BlockTable from "../components/blocks/BlockTable";

import KanbanBoard from "../components/workflow/KanbanBoard";

const Dashboard = () => {
  const { user } =
    useContext(AuthContext);

  const [stats, setStats] =
    useState(null);

  const [blocks, setBlocks] =
    useState([]);

  const [search,
    setSearch] =
    useState("");

  const fetchDashboard =
    async () => {
      try {
        let data;

        if (
          user.role ===
          "manager"
        ) {
          data =
            await getManagerDashboard();
        } else {
          data =
            await getEngineerDashboard();
        }

        setStats(data);
      } catch (error) {
        console.log(error);
      }
    };

  const fetchBlocks =
    async () => {
      try {
        const data =
          await getBlocks();

        setBlocks(data);
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
    if (user) {
      fetchDashboard();

      fetchBlocks();
    }
  }, [user]);

  if (!user)
    return <h1>Loading...</h1>;

  const filteredBlocks =
    blocks.filter(
      (block) =>
        block.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <div>
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1>
          Welcome{" "}
          {user.name}
        </h1>

        <h3>
          Role: {user.role}
        </h3>

        {/* stats */}

        <div
          style={{
            display: "flex",

            gap: "20px",

            marginTop: "20px",
          }}
        >
          {user.role ===
            "manager" && (
            <>
              <StatCard
                title="Total Blocks"
                value={
                  stats?.totalBlocks
                }
              />

              <StatCard
                title="Pending Approvals"
                value={
                  stats?.pendingApprovals
                }
              />

              <StatCard
                title="Unassigned Blocks"
                value={
                  stats?.unassignedBlocks
                }
              />
            </>
          )}

          {user.role ===
            "engineer" && (
            <>
              <StatCard
                title="Assigned Blocks"
                value={
                  stats?.totalAssigned
                }
              />

              <StatCard
                title="Completed"
                value={
                  stats?.completedBlocks
                }
              />
            </>
          )}
        </div>

        {/* status chart */}

        {user.role ===
          "manager" && (
          <div
            style={{
              marginTop:
                "40px",
            }}
          >
            <StatusChart
              statusCounts={
                stats?.statusCounts
              }
            />
          </div>
        )}

        {/* manager block creation */}

        {user.role ===
          "manager" && (
          <>
            <h2
              style={{
                marginTop:
                  "40px",
              }}
            >
              Create Block
            </h2>

            <BlockForm
              refreshBlocks={
                fetchBlocks
              }
            />
          </>
        )}

        {/* blocks */}

        <h2
          className="section-title"
          style={{
            marginTop:
              "40px",
          }}
        >
          Blocks
        </h2>

        <input
          placeholder="Search blocks..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            marginBottom:
              "20px",
          }}
        />

        <BlockTable
          blocks={filteredBlocks}
        />

        <h2
          className="section-title"
          style={{
            marginTop:
              "40px",
          }}
        >
          Workflow Board
        </h2>

        <KanbanBoard
          blocks={filteredBlocks}
          refreshBlocks={
            fetchBlocks
          }
          isEngineer={
            user.role ===
            "engineer"
          }
          isManager={
            user.role ===
            "manager"
          }
        />
      </div>
    </div>
  );
};

export default Dashboard;