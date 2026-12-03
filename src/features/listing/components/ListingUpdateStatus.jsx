import { useUrlParamsLegacy } from "@/hooks/useUrlParamsLegacy"
import { useCallback, useMemo } from "react"
import ModalParam from "@/components/common/ModalParam"
import { ConfirmMessage } from "@/components/common/ConfirmMessage"
import { useUrlState } from "@/hooks/useUrlState"
import { useAsync } from "@/hooks/useAsync"
import { listingService } from "../services/listingService"
import { Spinner } from "react-bootstrap"
import { toast } from "react-toastify";


export default function ListingUpdateStatus() {

	const options = {
		onSuccess: () => toast.success("Exito en la operacion!"),
		onError: () => toast.warning("Hubo un Error")
	}

	const updateStatus = useAsync(listingService.updateStatus, options)

	const { idParam, modalParam } = useUrlParamsLegacy();
	const { setSearchParams } = useUrlState()

	const onAction = useCallback(async () => {
		const updateValue = { 
			activate: "ACTIVE", 
			deactivate: "INACTIVE", 
			delete: "DELETED"
		}
		await updateStatus.execute(idParam, updateValue[modalParam])
		if (!updateStatus.loading) {
			setSearchParams(prev => ({ ...prev, tableVersion: Date.now(), modal: null }))
		}
	}, [idParam, modalParam, setSearchParams, updateStatus])

	const onClose = () => {
		setSearchParams(prev => ({ ...prev, modal: null }))
	} 

	const message = useMemo(() => {
		const action = { 
			delete: "eliminar", 
			deactivate: "pausar", 
			activate: "activar" 
		}
		return <>
			<span>Se procedera a <i><b>{action[modalParam]}</b>
			</i> la publicacion <b>#{idParam} </b></span>
			<span>.Desea continuar con la operacion?</span>
		</>   
	}, [idParam, modalParam])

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
							message={message}
							onClose={onClose} 
							onAction={() => onAction()}
						/>
					</div>
				}
			</ModalParam>   
		</>
	)
}