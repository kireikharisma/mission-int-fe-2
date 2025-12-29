import React from "react";

export default function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-[#0f1e93] text-white", // tombol login/register
    google: "bg-white text-black border", // tombol Google
    secondary: "bg-[#22282a] text-white", // tombol kecil lain
    disabled:
      "bg-transparent border border-gray-300 text-gray-400 font-semibold cursor-not-allowed",
  };
  return (
    <button
      className={`
        py-3 px-6 text-base rounded-full font-semibold 
        flex items-center justify-center gap-2 cursor-pointer
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {icon && <img src={icon} alt="" className="w-5 h-5" />}
      {children}
    </button>
  );
}
