type RootContainerProps = Readonly<{
  children: React.ReactNode;
  className?: string;
}>;

export function RootContainer({
  children,
  className = "",
}: RootContainerProps) {
  const containerClassName = [
    "mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClassName}>
      {children}
    </div>
  );
}