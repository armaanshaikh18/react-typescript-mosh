import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  setAlert: () => void;
}
const Alert = ({ children, setAlert }: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible">
      {children}
      <button type="button" className="btn-close" onClick={setAlert}></button>
    </div>
  );
};

export default Alert;
