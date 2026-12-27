export default function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 2xl:max-w-[1600px] ${className}`}
    >
      {children}
    </div>
  );
}
