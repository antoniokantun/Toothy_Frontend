
interface DetailItemProps {
    label: string;
    value?: string | number | null;
    className?: string;
    direction?: 'row' | 'column';
}

export const DetailItem = ({label, value, className = '', direction = 'column'}: DetailItemProps) => {

    const containerClass = direction === 'column'
        ? 'flex flex-col gap-1'
        : 'flex flex-row justify-between items-center gap-2';

    return (
        <div className={`${containerClass} ${className} mn-3`}>
            <span className="text-sm text-gray-500 font-medium">
                {label}
            </span>
            <span className="text-base text-gray-800 font-semibold break-wrap-word">
                {value || '-'}
            </span>
        </div>
    );
};