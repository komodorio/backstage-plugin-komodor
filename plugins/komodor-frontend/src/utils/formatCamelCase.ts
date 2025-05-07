export const formatCamelCase = (str: string): string => {
    return str
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .replace(/^./, s => s.toUpperCase())
        .replace(/\b(Id|Cpu|Api|Ui)\b/g, s => s.toUpperCase());
}
