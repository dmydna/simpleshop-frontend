import Button from 'react-bootstrap/Button';
import Tooltip from 'react-bootstrap/Tooltip';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import { useNavigate } from "react-router-dom";

export default function OverlayMenu() {
 
  const placement = 'left';
  const navigate = useNavigate()

  return (
    <>
        <OverlayTrigger
          key={placement}
          placement={placement}
          overlay={
            <Tooltip variant={"light"} id={`tooltip-${placement}`}>
              ir a <strong>historial de compras</strong>.
            </Tooltip>
          }
        >
          <Button 
            variant="light"
            onClick={()=> navigate('/user/purchases')} 
            className="btn-sm"
          > 
            <i className="bi-three-dots"></i>
          </Button>
        </OverlayTrigger>
    </>
  );
}