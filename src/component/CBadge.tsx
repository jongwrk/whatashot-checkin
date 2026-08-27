import { transparentize } from "polished";
import { type ReactNode } from "react";
import styled from "styled-components";
import { COLOR, FONTSIZE } from "../common/theme";

export const Badge = styled.span<{
  $color: string;
  $size: string;
  $padding: string;
}>`
  display: inline-block;
  border-radius: 50%;
  align-content: center;
  justify-content: center;
  text-align: center;
  align-self: center;
  justify-self: center;

  padding: ${({ $padding }) => $padding};
  font-size: ${({ $size }) => $size};
  color: ${({ $color }) => $color};
  background-color: ${({ $padding, $color }) =>
    $padding !== "0"
      ? transparentize(0.8, $color)
      : "transparent"};
`;

function CBadge({
  children,
  $color,
  $size,
  $padding,
}: {
  children: ReactNode;
  $color?: string;
  $size?: string;
  $padding?: string;
}) {
  return (
    <Badge
      $color={$color ?? COLOR.WHITE}
      $size={$size ?? FONTSIZE.S}
      $padding={$padding ?? "0"}
    >
      {children}
    </Badge>
  );
}

export default CBadge;
