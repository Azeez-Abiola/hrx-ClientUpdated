
type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
};

export const Divider = ({ orientation = 'horizontal', className }: DividerProps) => {
  const base = 'bg-[#EAECF0] my-5';
  const size =
    orientation === 'vertical'
      ? 'w-px h-auto'
      : 'h-px w-full';

  return <div className={`${base} ${size} ${className ?? ''}`} />;
};