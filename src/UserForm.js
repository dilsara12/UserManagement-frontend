import { Button, Grid, Input, Typography, Paper, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";

const positions = ["Manager", "Developer", "Designer", "Tester", "Intern"];

const UserForm = ({ addUser, submitted, data, isEdit, updateUser }) => {
  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState(""); // empty placeholder

  useEffect(() => {
    if (!submitted) {
      setId(0); setName(""); setAge(""); setContact(""); setEmail(""); setPosition("");
    }
  }, [submitted]);

  useEffect(() => {
    if (data?.id && data.id !== 0) {
      setId(data.id); setName(data.name); setAge(data.age || "");
      setContact(data.contact || ""); setEmail(data.email || "");
      setPosition(data.position || ""); // keep placeholder if empty
    }
  }, [data]);

  const handleSubmit = () => {
    const payload = { id, name, age, contact, email, position };
    isEdit ? updateUser(payload) : addUser(payload);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: "16px", backgroundColor: "#eef7fb" }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: "600", color: "#2c3e50" }}>
        {isEdit ? " Update User" : " Add New User"}
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Input fullWidth type="number" placeholder="ID" value={id} onChange={e => setId(e.target.value)} sx={{ p: 1, bgcolor: "#fff", borderRadius: "10px" }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Input fullWidth type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} sx={{ p: 1, bgcolor: "#fff", borderRadius: "10px" }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Input fullWidth type="number" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} sx={{ p: 1, bgcolor: "#fff", borderRadius: "10px" }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Input fullWidth type="text" placeholder="Contact No" value={contact} onChange={e => setContact(e.target.value)} sx={{ p: 1, bgcolor: "#fff", borderRadius: "10px" }}/>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Input fullWidth type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} sx={{ p: 1, bgcolor: "#fff", borderRadius: "10px" }}/>
        </Grid>

        {/* Wide dropdown for Position */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth sx={{ bgcolor: "#fff", borderRadius: "10px" }}>
            <InputLabel id="position-label"></InputLabel>
            <Select
              labelId="position-label"
              value={position}
              displayEmpty
              onChange={e => setPosition(e.target.value)}
              sx={{ minWidth: "100%" }}
            >
              <MenuItem value="" disabled >Positions</MenuItem> 
              {positions.map(pos => <MenuItem key={pos} value={pos}>{pos}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Button variant="contained" fullWidth sx={{ py: 1.5, fontWeight: "bold", borderRadius: "10px", backgroundColor: isEdit ? "#27ae60" : "#2980b9", "&:hover": { opacity: 0.9 } }} onClick={handleSubmit}>
            {isEdit ? "Update User" : "Add User"}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default UserForm;
