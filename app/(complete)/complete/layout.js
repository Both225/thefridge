function CompleteLayout({ children }) {
  return (
    <div className="flex justify-center items-center text-[1.8rem] font-medium h-screen">
      <main>{children}</main>
    </div>
  );
}

export default CompleteLayout;
