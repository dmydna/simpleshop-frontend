import React, { useState } from "react";
import {Button} from "react-bootstrap";

export default function CopyButton({value, message, showMessage=true, end=false, className, style={}}) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(value || '');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ cursor: 'pointer', outline: 'none', ...style}} className={className || ""}  onClick={handleCopy}>
            {showMessage && end && !copied && <span className="mx-2">{message || value}</span>}
            {showMessage && end && copied && <span className="mx-2">copied!</span>}
            {copied ?
                (<i className="bi bi-check-circle small  p-0 rounded"></i>) :
                (<i className="bi bi-copy small  rounded p-0"></i>)}
            {showMessage && !end && !copied && <span className="mx-2">{message || value}</span>}
            {showMessage && !end && copied && <span className="mx-2">copied!</span>}
        </div>
    );
}