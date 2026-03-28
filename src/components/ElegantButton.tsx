import styled from "styled-components";

type Variant = "dark" | "light";

const StyledButton = styled.button<{ $variant: Variant }>`
  font-size: 13px;
  padding: 10px 28px;
  border-radius: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 300;
  cursor: pointer;
  transition: 0.2s linear;
  font-family: 'Inter', sans-serif;

  background-image: ${({ $variant }) =>
    $variant === "dark"
      ? "linear-gradient(rgb(30, 30, 30), rgb(15, 15, 15))"
      : "linear-gradient(rgb(255, 255, 255), rgb(230, 230, 230))"};

  color: ${({ $variant }) =>
    $variant === "dark" ? "rgb(245, 245, 245)" : "rgb(10, 10, 10)"};

  border: 2px solid ${({ $variant }) =>
    $variant === "dark" ? "rgb(180, 140, 80)" : "rgb(50, 50, 50)"};

  border-bottom: 5px solid ${({ $variant }) =>
    $variant === "dark" ? "rgb(180, 140, 80)" : "rgb(50, 50, 50)"};

  box-shadow: 0px 1px 6px 0px ${({ $variant }) =>
    $variant === "dark" ? "rgba(180, 140, 80, 0.4)" : "rgba(50, 50, 50, 0.2)"};

  transform: translate(0, -3px);

  &:active {
    transform: translate(0, 0);
    border-bottom: 2px solid ${({ $variant }) =>
      $variant === "dark" ? "rgb(180, 140, 80)" : "rgb(50, 50, 50)"};
  }

  &:hover {
    box-shadow: 0px 3px 12px 0px ${({ $variant }) =>
      $variant === "dark" ? "rgba(180, 140, 80, 0.6)" : "rgba(50, 50, 50, 0.3)"};
  }
`;

interface ElegantButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  href?: string;
}

const ElegantButton = ({ children, variant = "dark", onClick, type = "button", href }: ElegantButtonProps) => {
  if (href) {
    return (
      <a href={href}>
        <StyledButton $variant={variant} type={type} onClick={onClick}>
          {children}
        </StyledButton>
      </a>
    );
  }
  return (
    <StyledButton $variant={variant} type={type} onClick={onClick}>
      {children}
    </StyledButton>
  );
};

export default ElegantButton;
