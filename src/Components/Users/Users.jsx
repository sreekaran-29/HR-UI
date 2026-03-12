import React, { useState, useEffect } from "react";
import { DataGrid, GridPagination } from "@mui/x-data-grid";
import { TextField, Box } from "@mui/material";
import { getallusers } from "../../Services/ApiCalls";

const Users = () => {
    const [rows, setRows] = useState([]);
    const [search, setSearch] = useState("");

    const fetchUsers = async () => {
        try {
            const users = await getallusers("http://127.0.0.1:8000/api/");
            console.log("Users : ", users);
            if(users.is_success){
                setRows(users.data);
                console.log(users.data);
            } else {
                setRows([]);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            setRows([]); // Ensure rows is always an array
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const columns = [
        { field: "id", headerName: "ID", flex: 2 },
        { field: "name", headerName: "Name", flex: 1 },
        { field: "email", headerName: "Email", flex: 1 },
        { field: "age", headerName: "Age", flex: 1 },
        { field: "role", headerName: "Role", flex: 1 },
    ];

    // Filter rows based on search term
    const filteredRows = rows.filter((row) =>
        Object.values(row)
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // Custom Pagination Component
    const CustomPagination = (props) => {
        return (
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    p: 1,
                }}
            >
                <Box>
                    <GridPagination
                        {...props}
                        showFirstButton
                        showLastButton
                        sx={{
                            "& .MuiTablePagination-toolbar": {
                                justifyContent: "flex-end",
                            },
                            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-select": {
                                display: "none", // Hide the default rows per page selector
                            },
                        }}
                    />
                </Box>
            </Box>
        );
    };

    return (
        <div className="mx-1 my-2" style={{ height: "88vh"}}>
            <Box className="p-1" sx={{ height: "80%" }}>
                {/* Search Bar */}
                <Box sx={{ mb: 2 }}>
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </Box>

                {/* DataGrid */}
                <DataGrid
                    width="100%"
                    rows={filteredRows}
                    columns={columns}
                    initialState={{
                        pagination: { paginationModel: { pageSize: 5 } },
                    }}
                    pageSizeOptions={[5, 10, 20]}
                    disableRowSelectionOnClick
                    slots={{
                        pagination: CustomPagination,
                    }}
                    sx={{
                        "& .MuiTablePagination-selectLabel , & .css-pdct74-MuiTablePagination-selectLabel, & .MuiSelect-select, & .MuiTablePagination-select, & .MuiTablePagination-selectLabel, & .MuiInputBase-root , & .MuiInputBase-colorPrimary , & .MuiTablePagination-input , & .css-16c50h-MuiInputBase-root-MuiTablePagination-select" : {
                            display: "none !important",
                        },
                        "& .MuiTablePagination-displayedRows , & .css-levciy-MuiTablePagination-displayedRows" : {
                            margin : "0px !important",
                        }
                    }}
                />
            </Box>
        </div>
    );
};

export default Users;