type LogoProps = {
  size?: number;
  className?: string;
};

export default function Logo({ size, className = '' }: LogoProps) {
  return (
    <img
      src="/logo-montaza-klima-zenica.svg"
      alt="Montaža klima Zenica"
      loading="eager"
      decoding="async"
      className={`w-auto flex-shrink-0 ${className}`}
      style={size !== undefined ? { height: size } : undefined}
    />
  );
}
