import ReactSelect, { type GroupBase, type Props as ReactSelectProps } from "react-select"

export interface SelectOption {
    value: string | number
    label: string
}

interface SelectProps extends ReactSelectProps<SelectOption, boolean, GroupBase<SelectOption>> {
    label?: string
}

const Select = ({ label, id, ...props }: SelectProps) => {
    return (
        <div className="flex flex-col gap-y-1.5">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <ReactSelect
                inputId={id}
                classNames={{
                    control: (state) =>
                        `!rounded-lg !border !bg-white !min-h-0 !py-0.5 !shadow-none p-3 ${
                            state.isFocused ? "!border-gray-900" : "!border-gray-300"
                        }`,
                    placeholder: () => "!text-gray-400",
                    singleValue: () => "!text-gray-900",
                    menu: () => "!z-50 !rounded-lg !border !border-gray-200 !bg-white !shadow-md p-2",
                    menuList: () => "!py-1",
                    option: (state) =>
                        state.isSelected
                            ? "!bg-gray-900 !text-white"
                            : state.isFocused
                              ? "!bg-gray-100 !text-gray-900"
                              : "!text-gray-700",
                }}
                unstyled
                menuPortalTarget={document.body}
                styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
                {...props}
            />
        </div>
    )
}

export default Select
