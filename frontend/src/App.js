import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import jwt_decode from "jwt-decode";
import { ErrorBoundary } from "react-error-boundary";
import AppNavbar from "./AppNavbar";
import Home from "./home";
import PrivateRoute from "./privateRoute";
import Register from "./auth/register";
import Login from "./auth/login";
import Logout from "./auth/logout";
import Profile from "./auth/profile";
import PlanList from "./public/plan";
import tokenService from "./services/token.service";
import UserListAdmin from "./admin/users/UserListAdmin";
import UserEditAdmin from "./admin/users/UserEditAdmin";
import SwaggerDocs from "./public/swagger";
import Delete from "./auth/delete";
import MainMenu from "./mainMenu";
import Ajustes from "./components/ajustes";
import { AudioPlayer} from "./components/audio";
import DeveloperList from "./developers/DeveloperList";
import JoinableMatches from "./joinableMatches";
import AchievementList from "./achievements/achievementList";
import AchievementEdit from "./achievements/achievementEdit";
import UserEdit from "./admin/users/UserEdit";
import GameLobby from "./gameLobby";


function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  )
}

function App() {
  const [ajustesVisible, setAjustesVisible] = useState(false);
  const [volume, setVolume] = useState(50);
  const [volume2, setVolume2] = useState(50);

  const jwt = tokenService.getLocalAccessToken();
  let roles = []
  if (jwt) {
    roles = getRolesFromJWT(jwt);
  }

  function getRolesFromJWT(jwt) {
    return jwt_decode(jwt).authorities;
  }

  let adminRoutes = <></>;
  let ownerRoutes = <></>;
  let userRoutes = <></>;
  let vetRoutes = <></>;
  let publicRoutes = <></>;

  roles.forEach((role) => {
    if (role === "ADMIN") {
      adminRoutes = (
        <>
          <Route path="/users" exact={true} element={<PrivateRoute><UserListAdmin /></PrivateRoute>} />
          <Route path="/users/:username" exact={true} element={<PrivateRoute><UserEditAdmin /></PrivateRoute>} />
          <Route path="/developers" element={<DeveloperList />} />
          <Route path="/achievements" element={<AchievementList />} />
          <Route path="/achievements/new" element={<AchievementEdit />} />
          <Route path="/achievements/:id" element={<AchievementEdit />} />
          <Route path="/users/edit" element={<UserEdit />} />                 
        </>)
    }
    if (role === "PLAYER") {
      ownerRoutes = (
        <>
          <Route path="/achievements" element={<AchievementList />} />
          <Route path="/achievements/new" element={<AchievementEdit />} />
          <Route path="/achievements/:id" element={<AchievementEdit />} />
          <Route path="/users/edit" element={<UserEdit />} />
        </>)
    }    
  })
  if (!jwt) {
    publicRoutes = (
      <>        
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mainMenu" element={<MainMenu />} />
        <Route path="/developers" element={<DeveloperList />} />
      </>
    )
  } else {
    userRoutes = (
      <>
        {/* <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} /> */}        
        <Route path="/logout" element={<Logout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile volume2={volume2} />} />
        <Route path="/delete" element={<Delete />} />
        <Route path="/mainMenu" element={<MainMenu />} />
        <Route path="/developers" element={<DeveloperList />} />
        <Route path="/joinableMatches" element={<JoinableMatches />} />
        <Route path="/gameLobby/:id" element={<GameLobby />} />
      </>
    )
  }

  return (
    <div>
      <ErrorBoundary FallbackComponent={ErrorFallback} >
        <AppNavbar onAjustesClick={() => setAjustesVisible(true)}/>
        <AudioPlayer src={"http://localhost:8080/audio/MainTheme.mp3"} volume={volume} />
        <Ajustes volume={volume} setVolume={setVolume} volume2={volume2} setVolume2={setVolume2} visible={ajustesVisible} setVisible={setAjustesVisible}/>
        <Routes>
          <Route path="/" element={<Home volume2={volume2} />} />
          <Route path="/mainMenu" element={<MainMenu volume2={volume2} />} />
          <Route path="/plans" element={<PlanList />} />
          <Route path="/docs" element={<SwaggerDocs />} />
          {publicRoutes}
          {userRoutes}
          {adminRoutes}
          {ownerRoutes}
          {vetRoutes}
        </Routes>
      </ErrorBoundary>
    </div>
  );
}

export default App;
