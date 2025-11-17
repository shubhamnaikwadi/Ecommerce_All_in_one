
interface TextProps {
  className?: string;
  children: string;
}
const Text = (props: TextProps) => {
  const { className, children } = props;


  return (
    <span className={`${className}`} dir={"ltr"}>
      {children}
    </span>
  );
};

export default Text;