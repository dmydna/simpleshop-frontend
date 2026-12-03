import { useUrlParams } from '@/hooks/useUrlParams';
import { useUrlState } from '@/hooks/useUrlState';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

export default function OffCanvasParam({children, title, placement="end", param}) {
  const [show, setShow] = useState(false);
  const {show: showParam} = useUrlParams();
  const {setSearchParams } = useUrlState()

  const handleClose = () => {
    setSearchParams(prev => ({...prev, showParam: null}))
    setShow(false)
  };
  const handleShow = () => setShow(true);

  useEffect(()=>{
    if(showParam == param){
      setShow(true)
    }else{
      setShow(false)
    }
  },[showParam])

  return (
    <>
      <Offcanvas style={{maxHeight: "650px"}} placement={placement} show={show} onHide={handleClose}>
        <Offcanvas.Header className='p-3f border-bottom' closeButton>
          <Offcanvas.Title>{title}</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {children}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
