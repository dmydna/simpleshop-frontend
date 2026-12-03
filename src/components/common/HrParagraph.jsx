export default function HrParagraph({children}){
	
	return (
        <div className="mt-3 mb-4">
            <p style={{ marginLeft: '-5px', lineHeight: '1.25rem' }} 
                className="small mb-0 fw-medium p-1 w-100">
                <i className="bi-exclamation-triangle mx-2 visually-hidden"></i>
                <span className="bg-white px-2 ">{children}</span>
            </p>
            <p style={{marginTop:'-12px'}} className="w-100 border-top"></p>
        </div>
	)
}
