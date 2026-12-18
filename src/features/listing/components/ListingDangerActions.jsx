import { useCallback, useMemo } from "react"
import ModalParam from "@/components/common/ModalParam"
import { ConfirmMessage } from "@/components/common/ConfirmMessage"
import { useUrlState } from "@/hooks/useUrlState"
import { useAsync } from "@/hooks/useAsync"
import { listingService } from "../services/listingService"
import { Spinner } from "react-bootstrap"
import { toast } from "react-toastify";
import { useUrlParams } from "@/hooks/useUrlParams"


const Message = ({id, url}) => {

	const state = { 
		delete:     ["eliminacion", "permanente"],
		deactivate: ["deshabilitacion", "temporal" ],
		activate:   ["activacion" , "temporal"]
	}

	return (
		<div style={{fontSize: '14px', lineHeight: '20px'}} className="p-1">
			<p className="mb-0">Esta accion es <b>{Array.isArray(state[url]) && state[url][1] || '' } </b>.</p>
			<span>Desea continuar con la <b> {Array.isArray(state[url]) && state[url][0]} </b>
			 del producto <b>#{id} </b></span>?
		</div>
	)   
}


export default function ListingDangerActions() {

	const options = {
		onSuccess: () => toast.success("Exito en la operacion!"),
		onError: () => toast.warning("Hubo un Error")
	}

	const updateStatus = useAsync(listingService.updateStatus, options)

	const { id, modal } = useUrlParams();
	const { setSearchParams } = useUrlState()

	const onAction = useCallback(async () => {
		const updateValue = { 
			activate:   "ACTIVE", 
			deactivate: "INACTIVE", 
			delete:     "DELETED"
		}
		await updateStatus.execute(id, updateValue[modal])
		if (!updateStatus.loading) {
			setSearchParams(prev => ({ ...prev, tableVersion: Date.now(), modal: null }))
		}
	}, [id, modal, setSearchParams, updateStatus])

	const onClose = () => {
		setSearchParams(prev => ({ ...prev, modal: null }))
	} 


	return (
		<>	
			<ModalParam param={"modal=deactivate,delete,activate"}>
				{updateStatus.loading && 
					<div
						className="p-5 m-5 text-center">
						<Spinner variant="primary" size="lg" />
						<p className="my-3 flex-fill">Cargando...</p>
					</div>
				}
				{!updateStatus.loading && 
					<div className="p-2 small">
						<ConfirmMessage 
							title={"Confirmacion Requerida"}
							message={<Message id={id} url={modal} />}
							onClose={onClose} 
							onAction={() => onAction()}
						/>
					</div>
				}
			</ModalParam>   
		</>
	)
}