import { Container, Row } from "react-bootstrap";
import React from "react";
import ChangeMailForm from "@features/auth/components/ChangeMailForm.jsx";
import PageFormLayout from "@/components/layout/PageFormLayout";
import GoToBack from "@/components/common/GoToBack";


function ChangeMail(){

    return (
      <PageFormLayout>
        <ChangeMailForm className={'bg-light rounded-4 p-4 p-md-5'} style={{maxWidth: 500}}>
             <div className="d-flex align-items-center gap-2 mb-4">
                <GoToBack />
                <i className="bi bi-envelope fs-4"></i>
                <p className="fs-4 m-0">Change email</p>
            </div>
        </ChangeMailForm>
      </PageFormLayout>
    )
}

export default ChangeMail;

