import React from "react";

type ActionButtonProps = {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  children?: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export default function ActionButton({
  onClick,
  children,
  className = "",
  type = "button",
  disabled = false,
}: ActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full border rounded py-2 hover:bg-gray-50 ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
