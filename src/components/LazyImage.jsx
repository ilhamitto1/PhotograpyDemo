export default function LazyImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  ...props
}) {
  return (
    <div className={`overflow-hidden ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out ${className}`}
        {...props}
      />
    </div>
  );
}
