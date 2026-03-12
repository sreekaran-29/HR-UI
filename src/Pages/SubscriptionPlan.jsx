import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { getallsubsctriptions,deletesubscriptionbyID } from "../Services/ApiCalls";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import PlanModal from "./PlanModal";

export default function SubscriptionPlan() {
    const [expandedPlan, setExpandedPlan] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [page, setPage] = useState(1);

    const emptyPlan = {
        id: "",
        name: "",
        description: "",
        image_url: "",
        status_id: 18,
        max_site: "",
        max_users_per_site: "",
        max_providers: "",
        price: [0, 0],
        billing_method: ["month", "year"],
        is_recurring: true,
        type: "create",
        monthly_price_id: "",
        yearly_price_id: "",
    };

    const [plansList, setPlansList] = useState([]);
    const [planData, setPlanData] = useState(emptyPlan);
    const [modalType, setModalType] = useState("create");
    const [showModal, setShowModal] = useState(false);

    const getallplans = async () => {
        try {
            const response = await getallsubsctriptions();
            setPlansList(response.data || []);
        } catch (error) {
            console.error("Error fetching subscriptions:", error);
        }
    };
    const deletesubscription = async (id) => {
        try{
            const response = await deletesubscriptionbyID(id);
            if(response.is_success){
                getallplans();
            }
        }catch(error){
            console.error("Error deleting subscription:", error);
        }
    }

    useEffect(() => {
        getallplans();
    }, []);

    const plans = plansList.map((p) => ({...p,status: p.status_id === 18 ? "active" : "inactive",}));

    const filteredPlans = plans.filter((plan) => {
        const q = search.toLowerCase();
        const matchSearch =
            plan.name?.toLowerCase().includes(q) ||
            plan.description?.toLowerCase().includes(q);
        const matchStatus = statusFilter === "all" || plan.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const itemsPerPage = 5;
    const totalPages = Math.ceil(filteredPlans.length / itemsPerPage);
    const paginatedPlans = filteredPlans.slice((page - 1) * itemsPerPage,page * itemsPerPage);

    const togglePlan = (id) => {
        setExpandedPlan((prev) => (prev === id ? null : id));
    };
    const deletePlan = (plan) => {
        if (plan.active_subscribers > 0) {
            alert("Subscription has active subscribers and cannot be deleted.");
            return;
        }
        alert(`Plan '${plan.name}' deleted (API call not implemented).`);
    };

    return (
        <div className="bg-white text-dark min-vh-100">
            <div className="container-fluid px-3 py-3">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
                    <div>
                        <h2 className="fw-bold mb-1 primary-custom">Subscription Plans</h2>
                        <p className="text-secondary mb-0">Manage billing plans and feature bundles.</p>
                    </div>
                    <button
                        className="btn px-4 py-2 mt-3 mt-md-0 bg-primary-custom"
                        onClick={() => {setModalType("create");setPlanData({ ...emptyPlan });setShowModal(true); }}>Create Plan</button>
                </div>
                <div className="row g-3 mb-4">
                    <div className="col-md-8">
                        <div className="position-relative">
                            <input
                                type="text"
                                className="form-control border-secondary ps-5 pe-5"
                                placeholder="Search plans..."
                                value={search}
                                onChange={(e) => {setSearch(e.target.value);setPage(1);}}/>
                            <i className="bi bi-search text-secondary position-absolute"
                                style={{top: "50%",left: "12px",transform: "translateY(-50%)",}}/>
                            {search && (
                                <button type="button" className="position-absolute" style={{top: "50%",right: "12px",transform: "translateY(-50%)",border: "none",background: "transparent",}}
                                    onClick={() => { setSearch(""); setPage(1); }}>
                                    <i className="bi bi-x-circle-fill" style={{ color: "red", fontSize: "18px" }}></i>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="col-md-4">
                        <select className="form-select border-secondary" value={statusFilter} onChange={(e) => {setStatusFilter(e.target.value);setPage(1);}}>
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    {paginatedPlans.map((plan) => (
                        <div key={plan.id} className="col-12 mb-3">
                            <div className="plan-card rounded-3" style={{ cursor: "pointer", backgroundColor: "whitesmoke" }} onClick={() => togglePlan(plan.id)} >
                                <div className="card-body p-3">
                                    <div className="row align-items-center">
                                        <div className="col-12 col-md-4 d-flex gap-3">
                                            <div className="rounded-3 d-flex justify-content-center align-items-center"
                                                style={{width: 56, height: 56, backgroundColor: "rgba(36,74,128,0.1)"}}>
                                                <span className="fw-bold primary-custom fs-5">{plan.name[0]}</span>
                                            </div>
                                            <div>
                                                <h5 className="mb-0">{plan.name}</h5>
                                                <small className="text-secondary">{plan.description} </small>
                                            </div>
                                        </div>

                                        <div className="col-6 col-md-3 mt-3 mt-md-0">
                                            <small>Monthly</small>
                                            <div className="fs-5 fw-bold">${plan.price[0]}</div>
                                        </div>

                                        <div className="col-6 col-md-3 mt-3 mt-md-0">
                                            <small>Yearly</small>
                                            <div className="fs-5 fw-bold">${plan.price[1]}</div>
                                        </div>

                                        <div className="col-12 col-md-2 text-md-end mt-3 mt-md-0">
                                            <span className={`badge px-3 py-2 ${ plan.status === "active" ? "bg-success" : "bg-danger" }`} >{plan.status.toUpperCase()} </span>
                                        </div>
                                    </div>

                                    <div
                                        className="overflow-hidden"
                                        style={{  maxHeight: expandedPlan === plan.id ? "500px" : "0px", transition: "max-height 0.35s ease", }} >
                                        <div className="pt-3">
                                            <div className="row offset-md-1">
                                                <div className="col-md-4">
                                                    <h6 className="primary-custom fw-bold"> <i className="bi bi-gear-fill me-1"></i> Plan Limits </h6>
                                                    <ul className="list-unstyled small">
                                                        <li className="d-flex justify-content-between"> <span>Maximum Sites</span> <strong>{plan.max_site}</strong> </li>
                                                        <li className="d-flex justify-content-between"> <span>Users per Site</span> <strong>{plan.max_users_per_site}</strong> </li>
                                                        <li className="d-flex justify-content-between"> <span>Max Providers</span> <strong>{plan.max_providers}</strong> </li>
                                                    </ul>
                                                </div>

                                                <div className="col-md-4">
                                                    <h6 className="text-info fw-bold"> <i className="bi bi-file-bar-graph-fill me-1"></i> Current Metrics </h6>
                                                    <ul className="list-unstyled small">
                                                        <li className="d-flex justify-content-between"> <span>Total Subscribers</span> <strong>{plan.total_subscribers}</strong> </li>
                                                        <li className="d-flex justify-content-between"> <span>Active Subscribers</span> <strong className="text-success"> {plan.active_subscribers} </strong> </li>
                                                        <li className="d-flex justify-content-between"> <span>Inactive Subscribers</span> <strong className="text-danger"> {plan.inactive_subscribers} </strong> </li>
                                                    </ul>
                                                </div>

                                                <div className="col-md-4">
                                                    <h6 className="fw-bold">
                                                        <i className="bi bi-lightning-charge-fill me-1 text-warning"></i>
                                                        Actions
                                                    </h6>

                                                    <div className="d-flex flex-column flex-md-row gap-2 pt-2">
                                                        <button className="btn bg-primary-custom w-100"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setModalType("edit");
                                                                setPlanData({
                                                                    id: plan.id,
                                                                    name: plan.name,
                                                                    description: plan.description,
                                                                    image_url: plan.image_url,
                                                                    status_id: plan.status_id,
                                                                    max_site: plan.max_site,
                                                                    max_users_per_site:
                                                                        plan.max_users_per_site,
                                                                    max_providers:
                                                                        plan.max_providers,
                                                                    price: [...plan.price],
                                                                    billing_method:
                                                                        plan.billing_method,
                                                                    is_recurring:
                                                                        plan.is_recurring,
                                                                    monthly_price_id:
                                                                        plan.monthly_price_id,
                                                                    yearly_price_id:
                                                                        plan.yearly_price_id,
                                                                    type: "update",
                                                                });
                                                                setShowModal(true);
                                                            }} >
                                                            <i className="bi bi-pencil" /> Edit
                                                        </button>

                                                        <button className="btn btn-danger w-100" onClick={(e) => { e.stopPropagation(); deletePlan(plan); }}>
                                                            <i className="bi bi-trash" /> Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row mt-4">
                    <div className="col-12 d-flex justify-content-center justify-content-md-end">
                        <Stack spacing={2}>
                            <Pagination count={totalPages} page={page} onChange={(_, val) => { setPage(val); setExpandedPlan(null); }} color="primary" shape="rounded"/>
                        </Stack>
                    </div>
                </div>

            </div>
            <PlanModal show={showModal} type={modalType} form={planData} setForm={setPlanData} onClose={() => setShowModal(false)} onSaved={() => { setShowModal(false); getallplans(); }}/>
        </div>
    );
}
