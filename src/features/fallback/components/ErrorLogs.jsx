import CopyButton from "@/components/common/CopyButton";
import JsonViewer from "@/components/common/JsonViewer";

export default function ErrorLogs({error, message=""}){
	
	return (
		<div className="
		position-relative
		bg-danger 
		text-danger 
		bg-opacity-10 
		mt-2 p-1 
		border 
		text-start 
		small
		overflow-y
		" 
			style={{ overflowX: 'hidden' ,overflowY: "auto", maxHeight: '200px', fontFamily: 'monospace' }}
		>
			<CopyButton style={{marginBottom: '-25px'}} value={JSON.stringify(error) || message} showMessage={false} 
				className="position-sticky right-0 top-0 me-1 h-100 text-end" />	

			<p className='small'><strong>Mensaje:</strong> {message}</p>
			{error?.status &&
				<p className='small'><strong>Estado:</strong> {error?.status || 'N/A'}</p>}
			{error?.path && 
				<p className='small'><strong>Ruta:</strong> {error?.path || 'N/A'}</p>}
			{error?.timestamp && 
				<p className='small'><strong>Fecha:</strong> {error?.timestamp.toLocaleString()}</p>
			}
			{error?.code && 
				<p className='small'><strong>Code:</strong> {error?.code}</p>
			}
			{error?.rawData && 
				<p className='small'><strong>Debug:</strong> 
					<JsonViewer data={error?.rawData} />
				</p>
			}
		</div>
	)
}