export const PlaceholderImage = ({
  label,
  className,
}: {
  label: string;
  className?: string;
}) => (
  <div
    className={`bg-[#D0EEEA] border-2 border-dashed border-[#7FCCD4] flex items-center justify-center rounded-xl ${
      className ?? ""
    }`}
  >
    <span className="text-xs text-[#7A9B97] text-center px-3 py-2 leading-tight">
      {label}
    </span>
  </div>
);

export default PlaceholderImage;
