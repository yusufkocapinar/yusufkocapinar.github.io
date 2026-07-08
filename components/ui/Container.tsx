import { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-screen-2xl
        px-8
        md:px-16
        lg:px-24
        xl:px-32
        2xl:px-40
        ${className}
      `}
    >
      {children}
    </div>
  );
}