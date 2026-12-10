import { useCallback, useMemo } from "react"
import ModalParam from "@/components/common/ModalParam"
import { ConfirmMessage } from "@/components/common/ConfirmMessage"
import { useUrlState } from "@/hooks/useUrlState"
import { useAsync } from "@/hooks/useAsync"
import { Spinner } from "react-bootstrap"
import { toast } from "react-toastify";
import { useUrlParams } from "@/hooks/useUrlParams"
import { productService } from "../services/productService"


export default function ProductDangerAction(){
	
	const options = {
		onSuccess: () => toast.success("Exito en la operacion!"),
		onError: () => toast.warning("Hubo un Error")
	}

	const updateStatus = useAsync(productService.updateStatus, options)

	const { id, modal } = useUrlParams();
	const { setSearchParams } = useUrlState()

	const onAction = useCallback(async () => {
		const updateValue = { 
			delete: "DELETED"
		}
		await updateStatus.execute(id, updateValue[modal])
		if (!updateStatus.loading) {
			setSearchParams(prev => ({ ...prev, tableVersion: Date.now(), modal: null }))
		}
	}, [id, modal, setSearchParams, updateStatus])


	const onClose = () => {
		setSearchParams(prev => ({ ...prev, modal: null }))
	} 

	const message = useMemo(() => {
		const action = { 
			delete: "eliminacion", 
		}
		return (
			<div style={{fontSize: '14px'}} className="p-1">
				<p className="mb-0">Esta accion es <b>permanente</b>.</p>
				<span>Desea continuar con la       <b> {action[modal]} </b>
				 del producto <b>#{id} </b></span>?
			</div>
		)   
	}, [id, modal])


	return (
		<>	
			<ModalParam param={"modal=delete"}>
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