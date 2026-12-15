import ImgAction from "@/components/common/ImgAction";
import OffCanvasToggle from "@/components/common/OffCanvasToggle";
import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import userDefaultXL from "@assets/icons/user-default-xl.png";
import StatusBadge from "@/components/common/StatusBadge";
import { useProfile } from "../hooks/useProfile";
import { useEffect } from "react";
import { useUrlParams } from "@/hooks/useUrlParams";


function CardProfile({ name, image, children, className, imgSize }) {

    const { profile,fetchData } = useProfile()
    const navigate = useNavigate()
    const { pageVersion } = useUrlParams()

    useEffect(()=>{
        fetchData()
    },[pageVersion])

    return (
        <Card  className={`p-0 border-0 text-start flex-row`}>
            <OffCanvasToggle/>


            <div className="d-block mx-auto position-relative">
                <ImgAction
                    action={() => navigate('/user/photo')}
                    icon={'bi-pencil'} 
                    className="perfil-img rounded-circle" 
                    src={profile?.image || userDefaultXL}
                          style={{
                              objectFit: 'cover',
                              height: imgSize || '120px',
                              width: imgSize || '120px',
                              padding: "1rem",
                              marginInline: "auto",
                          }} 
                />
            </div>


            <Card.Body className="rounded mt-2 ps-1 overflow-hidden me-3">
                <Card.Title className='fs-6 mb-0'>
                    { profile?.username || "" }
                </Card.Title>
                <Card.Text className="mb-0">
                <span style={{whiteSpace: 'nowrap', maxWidth:'100%'}} 
                    className="text-secondary mb-0 small d-inline-block text-truncate">
                    { profile?.email || 'your.email@mail.com' }
                </span>
                </Card.Text>
                <StatusBadge status={profile?.role} />
            </Card.Body>
        </Card>
    )
}

export default CardProfile;
