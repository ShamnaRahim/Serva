import classNames from "classnames";

export default function Button({
    label,
    onclick,
    type = "button",
    variant = "primary",
    size = "md",
    icon=null,
    onIconClick,
    iconPosition = "left",
    className = ""

}){
    const baseStyles =
    "flex items-center justify-center rounded-xl font-medium transition-all duration-200";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-500 text-white hover:bg-red-600",
    outline: "border border-gray-400 text-gray-700 hover:bg-gray-100",

  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return(
    <button
    type={type}
    onClick = {onclick}
    className={classNames(baseStyles,variants[variant],sizes[size],className)}
    >
        {icon && iconPosition === "left" && 
        <span className="mr-2" 
        onClick={ (e) =>{e.stopPropagation();  // ✅ prevent button's onClick from firing
        onIconClick?.();
        }}>
          {icon}
        </span>}
        <span>{label}</span>
        {icon && iconPosition === "right" && 
        <span 
        className="ms-2"
        onClick={ (e) => {
          e.stopPropagation();
          onIconClick?.();
        }}
        >{icon}</span>}
        
    </button>    
);
}
