
export const formatDate = ( isoDate: string, locale: string = 'es-MX'): string => {
    return new Date(isoDate).toLocaleDateString(locale,{
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });
};