import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { SaveSubscription } from "../Services/ApiCalls";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";


const PlanSchema = Yup.object().shape({
    name: Yup.string().required("Plan name is required"),
    status_id: Yup.number().required("Status is required"),
    description: Yup.string().required("Description is required"),
    max_site: Yup.number().typeError("Max Sites must be a number").required("Max Sites is required").min(1, "Must be at least 1"),
    max_users_per_site: Yup.number().typeError("Max Users per Site must be a number").required("Max Users per Site is required").min(1, "Must be at least 1"),
    max_providers: Yup.number().typeError("Max Providers must be a number").required("Max Providers is required").min(1, "Must be at least 1"),
});

export default function PlanModal({ show, type, form, setForm, onClose, onSaved }) {

    if (!show) return null;

    const savePlan = async (payload) => {
        try {
            const response = await SaveSubscription(payload);
            if (response.is_success) {
                onSaved();
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="modal-backdrop-custom" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal-container-custom" onClick={(e) => e.stopPropagation()}>
                <Formik
                    initialValues={form}
                    validationSchema={PlanSchema}
                    enableReinitialize
                    onSubmit={async (values, { setSubmitting }) => {
                        await savePlan(values);
                        setSubmitting(false);
                        onClose();
                    }}
                >
                    {({ isSubmitting, values, setFieldValue }) => (
                        <Form>
                            <div className="d-flex justify-content-between align-items-start mb-2">
                                <div>
                                    <h3 className="fw-bold primary-custom"> {type === "create" ? "Create Plan" : "Edit Plan"} </h3>
                                    <p className="text-secondary mb-0"> Define pricing, limits, and settings for this plan. </p>
                                </div>
                                <button type="button" className="btn-close" onClick={onClose}></button>
                            </div>
                            <hr />
                            <div className="modal-body-custom">
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Plan Name</label>
                                        <Field name="name" className="form-control" />
                                        <ErrorMessage name="name" component="div" className="text-danger" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Status</label>
                                        <Field as="select" name="status_id" className="form-select">
                                            <option value={18}>Active</option>
                                            <option value={19}>Inactive</option>
                                        </Field>
                                        <ErrorMessage name="status_id" component="div" className="text-danger" />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Description</label>
                                    <Field name="description" className="form-control" />
                                    <ErrorMessage name="description" component="div" className="text-danger" />
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Max Sites</label>
                                        <Field name="max_site" className="form-control" />
                                        <ErrorMessage name="max_site" component="div" className="text-danger" />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Max Users per Site</label>
                                        <Field name="max_users_per_site" className="form-control" />
                                        <ErrorMessage name="max_users_per_site" component="div" className="text-danger" />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Max Providers</label>
                                        <Field name="max_providers" className="form-control" />
                                        <ErrorMessage name="max_providers" component="div" className="text-danger" />
                                    </div>
                                </div>
                                
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Monthly Price</label>
                                        <Field name="monthlyPrice" className="form-control input-rounded" value={values.price[0]} disabled={type === 'edit'} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Annual Price</label>
                                        <Field name="annualPrice" className="form-control input-rounded" value={values.price[1]} disabled={type === 'edit'} />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Stripe Monthly Price ID</label>
                                        <Field name="monthly_price_id" className="form-control" disabled={type === 'edit'} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Stripe Annual Price ID</label>
                                        <Field name="yearly_price_id" className="form-control" disabled={type === 'edit'} />
                                    </div>
                                </div>
                                <label className="d-flex align-items-center gap-2 mb-3">
                                    <Field type="checkbox" name="is_recurring" disabled={type === 'edit'} style={{height:'20px',width:'20px'}} />
                                    Is Recurring
                                </label>
                            </div>
                            <div className="d-flex justify-content-end gap-3">
                                <button type="button" className="btn btn-danger px-4" onClick={onClose}>Cancel</button>
                                <button type="submit" className="btn bg-primary-custom px-4" disabled={isSubmitting}>
                                    {type === "create" ? "Create Plan" : "Save Changes"}
                                </button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
