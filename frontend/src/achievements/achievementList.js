import { Link } from "react-router-dom";
import tokenService from "../services/token.service";
import useFetchState from "../util/useFetchState";
import deleteFromList from "../util/deleteFromList";
import { useState } from "react";
import jwtDecode from "jwt-decode";
import '../static/css/achievements/achievements.css';
import { useIsAdmin } from "../hooks/useIsAdmin";

const imgnotfound = "https://cdn-icons-png.flaticon.com/512/5778/5778223.png";

export default function AchievementList() {
  const isAdmin = useIsAdmin();
  const jwt = tokenService.getLocalAccessToken();
  let isAdmin = false;

  if (jwt) {
    try {
      const decoded = jwtDecode(jwt);
      isAdmin = decoded?.authorities?.includes("ADMIN");
    } catch (err) {
      console.error("Error decodificando JWT", err);
    }
  }

  const [achievements, setAchievements] = useFetchState(
    [],
    `/api/v1/achievements`,
    jwt
  );

  const [alerts, setAlerts] = useState([]);
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);

  return (
    <div className="achievement-page-container">
      <h1 className="achievement-title">Achievements</h1>

      <div className="achievement-table-container">
        <table className="achievement-table">
          <thead>
            <tr>
              <th className="achievement-header">Name</th>
              <th className="achievement-header">Description</th>
              <th className="achievement-header">Image</th>
              <th className="achievement-header">Threshold</th>
              <th className="achievement-header">Metric</th>
              <th className="achievement-header">Actions</th>
            </tr>
          </thead>
          <tbody className="achievement-row">
            {achievements.map((a) => (
              <tr key={a.id}>
                <td className="achievement-cell">{a.name}</td>
                <td className="achievement-cell">{a.description}</td>
                <td className="achievement-cell">
                  <img
                    src={a.badgeImage || imgnotfound}
                    alt={a.name}
                    width="50px"
                    className="achievement-image"
                    draggable="false"
                  />
                </td>
                <td className="achievement-cell">{a.threshold}</td>
                <td className="achievement-cell">{a.metric}</td>
                <td className="achievement-cell">
                  {isAdmin && (
                    <div className="achievement-action-buttons">
                      <button className="button-edit">
                        <Link
                          to={`/achievements/${a.id}`}
                          className="achievement-link"
                        >
                          Edit
                        </Link>
                      </button>
                      <button
                        className="button-delete"
                        onClick={() =>
                          deleteFromList(
                            `/api/v1/achievements/${a.id}`,
                            a.id,
                            [achievements, setAchievements],
                            [alerts, setAlerts],
                            setMessage,
                            setVisible
                          )
                        }
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
      {isAdmin && (
        <button className="button-create">
          <Link
            to={`/achievements/new`}
          >
            Create Achievement
          </Link>
        </button>
      )}
    </div>
  );
}
