import { Box } from "@mui/material";
import UserForm from "./UserForm";
import UsersTables from "./UserTables";
import Axios from "axios";
import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = () => {
    Axios.get(process.env.REACT_APP_ENDPOINT + "/api/users")
      .then(response => setUsers(response?.data?.response || []))
      .catch(error => console.error("Axios Error:", error));
  };

  const addUser = (data) => {
    setSubmitted(true);
    Axios.post(process.env.REACT_APP_ENDPOINT+"/api/createuser", data)
      .then(() => {
        getUsers();
        setSubmitted(false);
        setIsEdit(false);
      })
      .catch(error => console.error("Axios Error:", error));
  };

  const updateUser = (data) => {
    setSubmitted(true);
    Axios.post(process.env.REACT_APP_ENDPOINT + "/api/updateuser", data)
      .then(() => {
        getUsers();
        setSubmitted(false);
        setIsEdit(false);
      })
      .catch(error => console.error("Axios Error:", error));
  };

  const deleteUser = (data) => {
    if (window.confirm("Are you sure?")) {
      Axios.post(process.env.REACT_APP_ENDPOINT + "/api/deleteuser", data)
        .then(() => getUsers())
        .catch(error => console.error("Axios Error:", error));
    }
  };

  return (
    <Box sx={{ width: "calc(100%-100px)", margin: "50px", marginTop: "100px" }}>
      <UserForm
        addUser={addUser}
        submitted={submitted}
        data={selectedUser}
        isEdit={isEdit}
        updateUser={updateUser}
      />
      <UsersTables
        rows={users}
        selectedUser={(data) => { setSelectedUser(data); setIsEdit(true); }}
        deleteUser={deleteUser}
      />
    </Box>
  );
};

export default Users;
