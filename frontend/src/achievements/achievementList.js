import { Table, Button } from "reactstrap";
import tokenService from "../services/token.service";
import useFetchState from "../util/useFetchState";
import { Link } from "react-router-dom";
import deleteFromList from "../util/deleteFromList";
import { useState } from "react";
import jwtDecode from "jwt-decode";

const imgnotfound = "https://cdn-icons-png.flaticon.com/512/5778/5778223.png";

export default function AchievementList() {
  const jwt = tokenService.getLocalAccessToken();
  let isAdmin = false;

if (jwt) {
  try {
    const decoded = jwtDecode(jwt);
    console.log(decoded);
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
  console.log(isAdmin);

  const [alerts, setAlerts] = useState([]);
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);

  const achievementList = achievements.map((a) => {
    return (
      <tr key={a.id}>
        <td className="text-center">{a.name}</td>
        <td className="text-center">{a.description}</td>
        <td className="text-center">
          <img
            src={a.badgeImage ? a.badgeImage : imgnotfound}
            alt={a.name}
            width="50px"
          />
        </td>
        <td className="text-center">{a.threshold}</td>
        <td className="text-center">{a.metric}</td>
        <td className="text-center">
          <td className="text-center">
  {isAdmin && (
    <>
      <Button outline color="warning">
        <Link
          to={`/achievements/${a.id}`}
          className="btn sm"
          style={{ textDecoration: "none" }}
        >
          Edit
        </Link>
      </Button>
      <Button
        outline
        color="danger"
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
      </Button>
    </>
  )}
</td>
        </td>
      </tr>
    );
  });

  return (
    <div>
      <div className="admin-page-container">
        <h1 className="text-center">Achievements</h1>
        <div>
          <Table aria-label="achievements" className="mt-4">
            <thead>
              <tr>
                <th className="text-center">Name</th>
                <th className="text-center">Description</th>
                <th className="text-center">Image</th>
                <th className="text-center">Threshold</th>
                <th className="text-center">Metric</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>{achievementList}</tbody>
          </Table>
          {isAdmin && (
  <Button outline color="success">
    <Link to={`/achievements/new`} style={{ textDecoration: "none" }}>
      Create Achievement
    </Link>
  </Button>
)}
        </div>
      </div>
    </div>
  );
}