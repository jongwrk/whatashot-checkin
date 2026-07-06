import type React from "react";
import styled from "styled-components";
import { COLOR, RADIUS } from "../common/theme";

interface CButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  $bgColor?: string;
  $color?: string;
}

const Button = styled.button<CButtonProps>`
  width: 100%;
  margin: 0;
  border: none;
  border-radius: ${RADIUS};
  outline: none;

  background-color: ${(props) => props.$bgColor};
  color: ${(props) => props.$color};
  font-size: small;

  cursor: pointer;

  &:hover {
    filter: opacity(0.8);
  }
`;

function CButton({
  children,
  $bgColor = COLOR.WHITE,
  $color = COLOR.BLACK,
  ...props
}: CButtonProps) {
  return (
    <Button {...props} $bgColor={$bgColor} $color={$color}>
      {children}
    </Button>
  );
}

export default CButton;
