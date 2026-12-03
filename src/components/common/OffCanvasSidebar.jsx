import { useUrlParams } from '@/hooks/useUrlParams';
import { useUrlState } from '@/hooks/useUrlState';
import { useEffect, useState } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';

export default function OffCanvasSidebar({children, title, placement="end"}) {

  const [hide, setHide] = useState(true);
  const { show }        = useUrlParams()
  const { setSearchParams } = useUrlState()

  const handleClose = () => {
    setSearchParams(prev => ({...prev, show: null}))
  };

  useEffect(()=>{
      setHide(show != 'offCanvas')
  },[show])

  return (
    <>
      <Offcanvas style={{maxWidth: "275px"}} placement={placement} show={!hide} onHide={handleClose}>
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

