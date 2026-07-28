import type React from "react";
import type { HTMLAttributes } from "react";
import styled from "styled-components";
import { COLOR, RADIUS, SPACING } from "../common/theme";

interface ICSelectableCardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  $selected?: boolean;
}

const Container = styled.div<ICSelectableCardProps>`
  padding: ${SPACING.M};
  border-radius: ${RADIUS};

  background-color: ${(props) =>
    props.$selected ? COLOR.PRIMARY : COLOR.WHITE};
  color: ${(props) =>
    props.$selected ? COLOR.WHITE : COLOR.GREY};
  border: 1px solid
    ${(props) =>
      props.$selected ? COLOR.PRIMARY : COLOR.LIGHT};

  &:hover {
    opacity: 0.8;
  }

  cursor: pointer;
`;

function CSelectableCard({
  children,
  $selected = false,
  ...props
}: ICSelectableCardProps) {
  return (
    <Container {...props} $selected={$selected}>
      {children}
    </Container>
  );
}

export default CSelectableCard;
