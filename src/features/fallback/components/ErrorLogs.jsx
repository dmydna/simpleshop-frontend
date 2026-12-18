import CopyButton from "@/components/common/CopyButton";

export default function ErrorLogs({error, message=""}){
	
	return (
		<div className="
		bg-danger 
		text-danger 
		bg-opacity-10 
		mt-2 p-1 
		rounded-2 
		border 
		text-start 
		small
		overflow-x
		" 
			style={{ maxHeight: '200px', fontFamily: 'monospace' }}
		>
			<CopyButton value={JSON.stringify(error)} showMessage={false} className="position-absolute right-0 mx-3" />	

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
				<p className='small'><strong>Debug:</strong> {JSON.stringify(error.rawData)} </p>
			}
		</div>
	)
}