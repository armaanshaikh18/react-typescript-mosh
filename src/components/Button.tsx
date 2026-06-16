interface Props {
  onClick: () => void;
}

const Button = ({ onClick }: Props) => {
  return (
    <button className="btn btn-primary alert-dismissible" onClick={onClick}>
      Click me
    </button>
  );
};

export default Button;
