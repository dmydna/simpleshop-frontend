import React from "react";
import ChangeMailForm from "@features/auth/components/ChangeMailForm.jsx";
import PageFormLayout from "@/components/layout/PageFormLayout";
import GoToBack from "@/components/common/GoToBack";


function ChangeMail(){

    return (
      <PageFormLayout>
        <ChangeMailForm className={'bg-light border rounded-4 p-4 p-md-5'} style={{maxWidth: 500}}>
             <div className="d-flex align-items-center gap-2 mb-4">
                <GoToBack />
                <p className="fs-4 m-0 mx-2">Change email</p>
                <i className="bi bi-envelope fs-5"></i>
            </div>
        </ChangeMailForm>
      </PageFormLayout>
    )
}

export default ChangeMail;

