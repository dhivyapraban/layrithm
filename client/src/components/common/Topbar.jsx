import { useContext } from "react";

import { AuthContext }
from "../../context/AuthContext";

const Topbar = () => {
  const { user } =
    useContext(AuthContext);

  return (
    <div className="topbar">
      <h2>
        Analog Layout Workflow
      </h2>

      <div className="topbar-right">
        <div>
          <strong>
            {user?.name}
          </strong>

          <p>
            {user?.role}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Topbar;