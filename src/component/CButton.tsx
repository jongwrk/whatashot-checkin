import type React from "react";
import styled from "styled-components";
import { COLOR, PADDING, RADIUS } from "../common/theme";

interface CButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  $bgColor?: string;
  $color?: string;
}

const Button = styled.button<CButtonProps>`
  margin: 0;
  border: none;
  border-radius: ${RADIUS};
  outline: none;
  padding: ${PADDING.RECT};
  font-size: 11px;
  min-height: 32px;
  min-width: 80px;

  background-color: ${(props) => props.$bgColor};
  color: ${(props) => props.$color};

  cursor: pointer;

  &:hover {
    filter: opacity(0.8);
  }
`;

function CButton({
  children,
  $bgColor = COLOR.WHITE,
  $color = COLOR.GREY,
  ...props
}: CButtonProps) {
  return (
    <Button {...props} $bgColor={$bgColor} $color={$color}>
      {children}
    </Button>
  );
}

export default CButton;
