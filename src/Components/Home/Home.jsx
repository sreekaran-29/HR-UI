import React, { useState } from "react";
import "../Navbar/SideNav.css";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Home = () => {
    const [value, setValue] = useState(null);
    const people = [
        {
            "name": "Sree Karan",
            "role": "Associate Software Engineer",
            "type": "Absent"
        },
        {
            "name": "ABC",
            "role": "Software Engineer",
            "type": "Absent"
        },
        {
            "name": "XYZ",
            "role": "Software Engineer",
            "type": "Leave"
        },
        {
            "name": "Someone",
            "role": "Associate Software Engineer",
            "type": "Leave"
        },
    ];
    const doughnutData = {
        labels: ["Present", "Absent", "Leave"],
        datasets: [
            {
                data: [60, 5, 8],
                backgroundColor: ["rgb(255, 99, 132)", "rgb(54, 162, 235)", "rgb(255, 205, 86)"],
                borderColor: ["rgb(255, 99, 132)", "rgb(54, 162, 235)", "rgb(255, 205, 86)"],
                borderWidth: 1,
            },
        ],
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom",
                labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                },
            },
        },
    };

    return (
        <div className="px-2 py-3 mx-1" style={{ backgroundColor: "whitesmoke",height:'92vh' }}>
            <div className="d-lg-flex flex-lg-row">
                <div className="col-lg-9 col-sm-12 mb-2">
                    <div className="card py-3 border-0 rounded-3 px-3 h-100 d-flex flex-row justify-content-between">
                        <div>
                            <p className="h1" style={{ color: "rgb(28, 61, 92)" }}>ABC Technologies</p>
                            <p className="fst-italic fs-6 mb-2">
                                “Our people shape our purpose; our purpose serves our clients.!”
                            </p>
                            <p className="fst-italic fs-6 mb-2">HIPAA Compliant & Microsoft Silver Partner</p>
                            <p className="fst-italic fs-6 m-0">New York USA | Chennai India</p>
                        </div>
                        <div className="d-none d-xl-block me-5">
                            <img src="Genix_Logo.png" alt="Genix Logo" style={{ height: "150px", borderRadius: "200px" }} />
                        </div>
                    </div>
                </div>

                <div className="d-flex flex-column flex-md-row flex-lg-column gap-lg-2 px-lg-3 col-lg-3 h-100">
                    <div className="card pt-2 pb-1 px-3 border-0 rounded-2 col-md-6 col-lg-12 me-md-1 mb-2">
                        <button className="border-0 rounded-2 py-lg-2 mb-1" style={{ backgroundColor: "rgb(28, 61, 92)" }}>
                            <span className="text-white p-2 text-center">Mark Attendance</span>
                        </button>
                        <small className="p-0 m-0 text-muted text-center">Last Punch on March 5, 9:22 AM</small>
                    </div>

                    <div className="card pt-2 pb-1 px-3 border-0 rounded-2 col-md-6 col-lg-12 mb-2">
                        <button className="border-0 rounded-2 py-lg-2 mb-1" style={{ backgroundColor: "rgb(28, 61, 92)" }}>
                            <span className="text-white p-2 text-center">Pending Tasks</span>
                        </button>
                        <p className="p-0 m-0 fs-6 text-muted text-center">1</p>
                    </div>
                </div>
            </div>

            <div className="d-lg-flex flex-lg-row flex-md-column" style={{ backgroundColor: "whitesmoke" }}>

                <div className="col-lg-4 pe-lg-1 mb-3 rounded-1">
                    <div className="card border-0 h-100">
                        <div className="d-flex justify-content-between px-3 pt-1 mt-1">
                            <small className="h5 fw-bold" style={{ color: "rgb(28, 61, 92)" }}>Calendar</small>
                            <small><a href="#" className="fw-bold" style={{ textDecoration: "none" }}>Go to Calendar</a></small>
                        </div>
                        <div className="pb-2 pt-1 mb-1">
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateCalendar
                                    value={value}
                                    onChange={(newValue) => setValue(newValue)}
                                    sx={{
                                        width: "90%",
                                        borderRadius: "20px",
                                        backgroundColor: "rgb(28, 61, 92)",
                                        "& .MuiPickersCalendarHeader-root": {
                                            backgroundColor: "rgb(28, 61, 92)",
                                            color: "white",
                                        },
                                        "& .MuiPickersDay-root": {
                                            color: "white",
                                        },
                                        '& .MuiPickersDay-today': {
                                            backgroundColor: 'white',
                                            color: 'rgb(28, 61, 92)',
                                        },
                                        '& .MuiPickersYear-root': {
                                            color: 'white',
                                            '&.Mui-selected': {
                                                backgroundColor: 'rgb(28, 61, 92)',
                                                color: 'white',
                                            },
                                            '&:hover': {
                                                backgroundColor: 'rgb(21, 102, 177)',
                                                borderRadius: '20px',
                                            },
                                        },
                                        '& .MuiTypography-root , & .MuiTypography-caption , & .MuiDayCalendar-weekDayLabel': {
                                            color: 'white !important',
                                        },
                                        '& .MuiSvgIcon-root , & .MuiSvgIcon-fontSizeInherit , & .MuiPickersArrowSwitcher-leftArrowIcon , & .css-1vooibu-MuiSvgIcon-root':{
                                            color:'white !important',
                                        }
                                    }}
                                />
                            </LocalizationProvider>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 pe-lg-1 mb-3 rounded-1">
                    <div className="card border-0 h-100">
                        <div className="d-flex justify-content-between px-3 pt-1 mt-1">
                            <small className="h5 fw-bold" style={{ color: "rgb(28, 61, 92)" }}>Today's Leave</small>
                            <small>
                                <a href="#" className="fw-bold" data-bs-toggle="modal" data-bs-target="#staticBackdrop" style={{ textDecoration: "none" }}>
                                    View People
                                </a>
                            </small>
                        </div>
                        <div className="py-4 h-100">
                            <Doughnut data={doughnutData} options={doughnutOptions} />
                        </div>
                    </div>
                </div>

                <div className="modal fade" id="staticBackdrop" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold" id="staticBackdropLabel" style={{ color: 'rgb(28, 61, 92)' }}>People on Leave</h5>
                            </div>
                            <div className="modal-body px-3 py-2">
                                {people.map((element, index) => {
                                    return (
                                        <div key={index} className="card border-0 rounded-3 shadow py-2 px-3 d-flex flex-row mb-2">
                                            <div>
                                                <i className="bi bi-person-circle me-3" style={{ fontSize: "50px", color: 'rgb(28, 61, 92)' }}></i>
                                            </div>
                                            <div className="d-flex flex-column align-content-center mt-2 pt-1">
                                                <span className="fw-bold fs-6">{element.name}</span>
                                                <span>{element.role}</span>
                                                <span className="fw-bold" style={{ color: 'rgb(28, 61, 92)' }}>{element.type}</span>
                                            </div>
                                        </div>
                                    );
                                })}

                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn" data-bs-dismiss="modal" style={{ backgroundColor: 'rgb(28, 61, 92)', color: 'white' }}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 pe-lg-3 mb-3 rounded-1">
                    <div className="card border-0 h-100">
                        <div className='d-flex justify-content-between px-3 pt-1 mt-1'>
                            <small className='h5 fw-bold' style={{ color: 'rgb(28, 61, 92)' }}>Leave Balance</small>
                        </div>
                        <div className='py-2 px-3'>
                            <div className='card px-3 py-4 mb-2 d-flex flex-row justify-content-between' style={{ backgroundColor: 'rgb(28, 61, 92)' }}>
                                <span className='text-white h6'>Casual Leave</span>
                                <span className='text-white me-3 fw-bold'>10</span>
                            </div>
                            <div className='card px-3 py-4 mb-2 d-flex flex-row justify-content-between' style={{ backgroundColor: 'rgb(28, 61, 92)' }}>
                                <span className='text-white h6'>Sick Leave</span>
                                <span className='text-white me-3 fw-bold'>10</span>
                            </div>
                            <div className='card px-3 py-4 mb-2 d-flex flex-row justify-content-between' style={{ backgroundColor: 'rgb(28, 61, 92)' }}>
                                <span className='text-white h6'>Earned Leave</span>
                                <span className='text-white me-3 fw-bold'>10</span>
                            </div>
                            <div className='card px-3 py-4 mb-2 d-flex flex-row justify-content-between' style={{ backgroundColor: 'rgb(28, 61, 92)' }}>
                                <span className='text-white h6'>Probation Leave</span>
                                <span className='text-white me-3 fw-bold'>10</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
