import React, {  } from "react";
import CompleteRegisterForm from "@/features/auth/components/CompleteRegisterForm.jsx";
import PageFormLayout from "@/components/layout/PageFormLayout";
import GoToBack from "@/components/common/GoToBack";


export default function CompleteRegister(){

    return (
        <PageFormLayout>
            <CompleteRegisterForm className={'bg-light rounded-4 border p-3 p-md-4'} style={{maxWidth: 500}}>
                <div className="d-flex align-items-center gap-2 mb-2">
                    <GoToBack/>
                    <i class="bi bi-person-gear fs-5 d-none"></i>
                    <p className="fs-5 m-0">Complete Registration</p>
                </div>
                <hr className="text-secondary" />
            </CompleteRegisterForm>
        </PageFormLayout>
    )


}

