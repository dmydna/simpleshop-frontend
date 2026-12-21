import PlaceholderIcon from '@/components/common/PlaceholderIcon';
import SortByParam from '@/components/common/SortButton';
import StatusBadge from '@/components/common/StatusBadge';
import { useListManagerSync } from '@/hooks/useListManagerSync';
import Pagination from '@/features/pagination/components/Pagination.jsx';
import { useUrlState } from '@/hooks/useUrlState';
import React from 'react';
import { Button, Form, Table } from 'react-bootstrap';
import { useUser } from '../hooks/useUser';
import DataState from '@/components/common/DataState';
import UserEmpty from './UserEmpty';


// TODO: resolver filtro crud de usuarios
const UserTable = ({  className }) => {

    const baseHook = useUser();
    const { content, loading,  totalPages, refreshData, error } = baseHook

    const { setSearchParams } = useUrlState()
    const { id } = useListManagerSync({ baseHook: baseHook })

    const toggleSelect = (item) => {
        setSearchParams(prev => ({...prev,
            id: id != item?.id ? item?.id : null
        }))
    }

    const openDialogActions = (item)=>{
        setSearchParams(prev => ({ ...prev, modal: 'action', id: item?.id  }))
    }

    return (
        <DataState
            loading={loading}
            error={error}
            data={content}
            onRetry={refreshData}
            emptyComponent={<UserEmpty />}
        >
        <>
            <div className={`${className} small w-100`}>


                <Table style={{ overflowX: 'auto' }} className="mb-0 w-100" striped={false} bordered={false} hover={true}>
                    <thead className=''>

                            <tr className='border-bottom'>
                                {/* Selection */}
                                <th style={{ width: '50px' }} className='d-none  d-md-table-cell text-secondary'>
                                    <i class="bi bi-grip-vertical"></i>
                                </th>
                                {/* Item */}
                                <th style={{ width: '250px' }}  className='text-secondary'>
                                    <SortByParam name="username"> Username </SortByParam>
                                </th>
                                <th style={{ width: '200px' }} className='text-secondary'>Role</th>
                                <th style={{ width: '200px' }} className='text-secondary'>Email</th>
                                <th style={{ width: '200px' }} className='text-secondary'>Status</th>
                                {/* Action */}
                                <th style={{ width: '50px' }} className='d-block d-table-cell d-md-none text-secondary'></th>
                            </tr>

                    </thead>
                    <tbody>
                        { content?.map((item) => (


                                <tr className={`pointer ${item?.id === id ? 'selected' : ''}`}
                                    style={{ overflow: "visible", height: "70px" }} key={item.id}>

                                    {/* Selection */}
                                    <td
                                        onClick={() => toggleSelect(item)}
                                        className='text-secondary d-none p-0 d-md-table-cell'>
                                        <Form.Check // prettier-ignore
                                            type='checkbox'
                                            id={`default-radio`}
                                            className='mt-3 input-tint'
                                            checked={id == item.id}
                                            onChange={(e) => {
                                                e.stopPropagation();
                                                toggleSelect(item);
                                            }}
                                        />
                                    </td>

                                    {/* Item */}

                                    {/* USERNAME + PIC */}
                                    {item?.username && (
                                        <td>
                                            {item?.image ?
                                            <>
                                                <img
                                                    style={{ objectFit: 'contain', width: '40px', height: '40px' }} // Altura fija igual al texto
                                                    className="border border-1 rounded flex-shrink-0 my-2"
                                                    src={item?.image}
                                                />
                                                <span className='flex-grow-1 mx-3 fw-medium'>{item?.username}</span>
                                            </>
                                            :
                                            <div className='d-flex align-items-center my-2'>
                                                <PlaceholderIcon className='fs-5' variant={'danger'} icon={'bi-person'} />
                                                <span className='flex-grow-1 mx-3 fw-medium'>{item?.username}</span>
                                            </div>

                                            }


                                        </td>
                                    )}


                                    {/* ROLE */}
                                    <td style={{ lineHeight: '4.2', textAlign: 'start' }}  >
                                        <StatusBadge style={{lineHeight: '20px'}} status={item?.role} />
                                    </td>

                                     {/* EMAIL */}
                                    <td className='fw-medium' style={{ lineHeight: '4.2', textAlign: 'start' }}  >
                                        <i className='bi bi-email'></i>
                                        {item?.email}
                                    </td>

                                     {/* STATUS */}    
                                    <td style={{ lineHeight: '4.2', textAlign: 'start' }} >
                                        <StatusBadge style={{lineHeight: '20px'}} status={item?.meta?.status}/ >
                                    </td>

                                    {/** ACTION */}
                                    <td className='small d-table-cell d-md-none'
                                        style={{ lineHeight: '4.2', textAlign: 'end' }}  >
                                        <Button
                                            variant="border-0 btn-light"
                                            size="sm"
                                            onClick={ () => openDialogActions(item) }
                                        >
                                            <i className="bi bi-three-dots h5"></i>
                                        </Button>
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </Table>


            </div>

            <Pagination
                className="mb-0"
                totalPages={totalPages}
            />

        </>
     </DataState>
    );
}


export default React.memo(UserTable);
