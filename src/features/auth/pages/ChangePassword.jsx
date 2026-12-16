import { Container, Row } from "react-bootstrap";
import React from "react";
import ChangePasswordForm from "@features/auth/components/ChangePasswordForm.jsx";
import PageFormLayout from "@/components/layout/PageFormLayout";
import ButtonCircle from "@/components/common/ButtonCircle";
import GoToBack from "@/components/common/GoToBack";


function ChangePassword(){

    return (
      <PageFormLayout>
        <ChangePasswordForm className={'bg-light rounded-4 border p-4 p-md-5'} style={{maxWidth: 500}}>
            <div className="d-flex align-items-center gap-2 mb-4">
                <GoToBack/>
                <p className="fs-4 m-0 mx-2">Change Password</p>
                <i className="bi bi-shield-lock fs-5"></i>
            </div>
        </ChangePasswordForm>
      </PageFormLayout>
    )
}

export default ChangePassword;

