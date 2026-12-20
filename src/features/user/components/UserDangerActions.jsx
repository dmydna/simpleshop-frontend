import { useCallback } from "react"
import ModalParam from "@/components/common/ModalParam"
import { ConfirmMessage } from "@/components/common/ConfirmMessage"
import { useUrlState } from "@/hooks/useUrlState"
import { useAsync } from "@/hooks/useAsync"
import { Spinner } from "react-bootstrap"
import { toast } from "react-toastify";
import { userService } from "../service/userService"
import { MODAL } from "@/utils/urlConstants"
import PageLoading from "@/features/fallback/pages/PageLoading"

const asyncOptions = {
	onSuccess: () => toast.success("Exito en la operacion!"),
	onError:   () => toast.warning("Hubo un Error")
}

const Message = ({id, action}) => {

	return (
		<div style={{fontSize: '14px'}} className="p-1">
			<p className="mb-0">Esta accion es <b>permanente</b>.</p>
			<span>Desea continuar con la <b> eliminacion </b>
			 del producto <b>#{id} </b></span>?
		</div>
	)   
}


export default function UserDangerAction(){
	
	const updateStatus = useAsync(userService.updateStatus, asyncOptions)
	const { setSearchParams, searchParams } = useUrlState()

	const onAction = useCallback(async () => {
		await updateStatus.execute(searchParams?.id, "DELETED")
		if (!updateStatus.loading) {
			setSearchParams(prev => ({ 
				...prev, 
				tableVersion: Date.now(), 
				modal: null 
			}))
		}
	}, [searchParams?.id, setSearchParams, updateStatus])


	const onClose = () => {
		setSearchParams(prev => ({ ...prev, modal: null }))
	} 

	return (
		<>	
			<ModalParam param={"modal=delete"}>
				{ updateStatus.loading && <PageLoading />}
				{!updateStatus.loading && 
					<div className="p-2 small">
						<ConfirmMessage 
							title={"Confirmacion Requerida"}
							message={<Message id={searchParams?.id} action={"delete"} />}
							onClose={onClose} 
							onAction={() => onAction()}
						/>
					</div>
				}
			</ModalParam>   
		</>
	)
}