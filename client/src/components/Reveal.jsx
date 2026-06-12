import useInView from '../hooks/useInView.js';

export default function Reveal({
  as: Tag = 'div',
  className = '',
  visibleClassName = 'animate-fade-in-up',
  delay = 0,
  children,
  ...props
}) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`${className} ${inView ? visibleClassName : 'opacity-0'}`}
      style={inView && delay ? { animationDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
