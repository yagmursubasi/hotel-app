import { type FC, type JSX } from "react";
import Return from "./return";

interface ContainerProps {
  children: JSX.Element | JSX.Element[];
}

const Container: FC<ContainerProps> = ({ children }) => {
  return (
    <div className="container">
      <Return />
      {children}
    </div>
  );
};

export default Container;
