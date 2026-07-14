export const helperFunctions = {
    shortingText: (text: string, maxLength: number) => {
        if (text.length <= maxLength) return text
        return `${text.slice(0, maxLength)}...`
    },
    getSingkatan: (text: string) => {
        return text
            .trim()
            .split(/\s+/)
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
    },
    formatOptionsDropdown: <T, V extends keyof T>(
        data: T[],
        valueKey: T[V] extends string | number ? V : never,
        labelKey: keyof T
    ) => {
        return data.map((item) => ({
            value: item[valueKey] as string | number,
            label: String(item[labelKey]),
        }))
    },
}
