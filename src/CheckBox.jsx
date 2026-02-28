import { Check } from "lucide-react";

const CheckBox = ({ label, checked, onChange }) => {
    return (
        <label className="flex gap-4 items-center cursor-pointer">
            <input type="checkbox"
                className="hidden"
                checked={checked}
                onChange={onChange}
            />

            <div className={`flex size-6 items-center gap-2 border-2 border-secondary-text rounded-md justify-center ${checked ? 'bg-accent border-none' : 'bg-transparent'}`}>
                {checked && <Check className="size-4 text-black " />}

            </div>
            <span
                className={`flex-1 w-full ${checked ? 'text-secondary-text line-through' : 'text-white'}`}> {label}</span>
        </label>
    );
}

export default CheckBox;