import {Dialog} from 'primereact/dialog';

interface ModalProps {
    header: string;
    visible: boolean;
    onHide: () => void;
    children: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
}

export const Modal = ({header, visible, onHide, children, footer, className}: ModalProps)=> {
    return (
        <div>
            <Dialog 
            header={header}
            visible={visible}
            onHide={onHide}
            draggable={false}
            resizable={false}
            className={`w-11/12 md:w-1/2 lg:w-1/3 ${className || ''}`}
            modal
            footer={footer}
            headerClassName="border=b pb-2"
            contentClassName="pt-4"
            >
                {children}
            </Dialog>
        </div>
    );
};