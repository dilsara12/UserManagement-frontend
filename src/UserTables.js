import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from "@mui/material";

const positionColors = {
  Manager: "primary",
  Developer: "success",
  Designer: "warning",
  Tester: "info",
  Intern: "default",
};

const UsersTables = ({ rows, selectedUser, deleteUser }) => (
  <TableContainer component={Paper} elevation={3} sx={{ borderRadius: "16px", overflow: "hidden" }}>
    <Table>
      <TableHead sx={{ bgcolor: "#2980b9" }}>
        <TableRow>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>ID</TableCell>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Name</TableCell>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Age</TableCell>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Contact</TableCell>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Email</TableCell>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Position</TableCell>
          <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Action</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.length > 0 ? rows.map(row => (
          <TableRow key={row.id} hover>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.age}</TableCell>
            <TableCell>{row.contact}</TableCell>
            <TableCell>{row.email}</TableCell>
            <TableCell>
              <Chip label={row.position} color={positionColors[row.position] || "default"} variant="outlined" />
            </TableCell>
            <TableCell>
              <Button size="small" sx={{ mr: 1, bgcolor: "#f39c12", color: "#fff", "&:hover": { bgcolor: "#d68910" } }} onClick={() => selectedUser(row)}>Edit</Button>
              <Button size="small" sx={{ bgcolor: "#e74c3c", color: "#fff", "&:hover": { bgcolor: "#c0392b" } }} onClick={() => deleteUser({ id: row.id })}>Delete</Button>
            </TableCell>
          </TableRow>
        )) : (
          <TableRow>
            <TableCell colSpan={7} align="center">No Data Found </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </TableContainer>
);

export default UsersTables;
