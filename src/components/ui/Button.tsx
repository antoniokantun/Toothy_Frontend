import { Button as PrimeButton, ButtonProps } from 'primereact/button';

interface MyButtonProps extends ButtonProps {
    label: string;
    variant?: 'info' | 'success' | 'danger';
}

export const Button = ({ label, variant = 'info', className, ...props }: MyButtonProps) => {
    return (
        <PrimeButton 
            label={label} 
            severity={variant}
            className={`w-full sm:w-auto ${className}`} 
            {...props} 
        />
    );
};