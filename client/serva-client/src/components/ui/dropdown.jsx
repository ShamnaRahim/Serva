export default function Dropdown({options,selected,onSelect}){
return(
    <div className="relative">
        <select
         value={selected}
         onChange={ (e) => (onSelect(e.target.value))}
         className="border rounded p-2"
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))
            }
        </select>
    </div>
)
}