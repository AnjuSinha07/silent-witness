type TagProps = {
  children: React.ReactNode;
};

export default function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center border border-[#C16B9F]/25 bg-[#C16B9F]/10 px-3 py-1 text-xs font-medium tracking-wide text-[#A64F83]">
      {children}
    </span>
  );
}