import type React from "react";
import styled from "styled-components";
import { RADIUS } from "../common/theme";

interface ICIconProps {
  $bgColor?: string;
  $color?: string;
  children: React.ReactNode;
}

const Container = styled.div<ICIconProps>`
  height: 16px;
  width: 16px;
  padding: 4px;
  border-radius: ${RADIUS};

  background-color: ${(props) => props.$bgColor};
  color: ${(props) => props.$color};
`;

function CIcon({
  $bgColor = "transparent",
  $color = "transparent",
  children,
  ...props
}: ICIconProps) {
  return (
    <Container $bgColor={$bgColor} $color={$color}>
      {children}
    </Container>
  );
}

export default CIcon;

///
<svg
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 24 24"
  strokeWidth={1.5}
  stroke="currentColor"
  className="size-6"
>
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    d="m4.5 12.75 6 6 9-13.5"
  />
</svg>;

///
