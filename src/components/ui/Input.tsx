import React from "react";
import { InputText, InputTextProps } from "primereact/inputtext";

interface InputProps extends InputTextProps {
    label?: string;
    error?: string;
    id: string; 
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, id, className, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1 w-full">
                {label && (
                    <label htmlFor={id} className="text-sm font-medium text-gray-700">
                        {label}
                    </label>
                )}
                
                <InputText
                    id={id}
                    ref={ref}
                    className={`w-full ${error ? 'p-invalid' : ''} ${className}`}
                    {...props}
                />
                
                {error && <small className="text-red-500 text-xs">{error}</small>}
            </div>
        );
    }
);