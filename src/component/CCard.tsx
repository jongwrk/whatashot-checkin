import type { ReactNode } from "react";
import styled, { css } from "styled-components";
//
import { Grid, Hover } from "../common/common.style";
import { COLOR, RADIUS, SPACING } from "../common/theme";

const Container = styled.div<{ $bgColor?: string }>`
  border-radius: ${RADIUS};
  background-color: ${({ $bgColor }) =>
    $bgColor ?? COLOR.WHITE};
  padding: ${SPACING.S};
`;

const Clickable = styled(Container)`
  cursor: pointer;

  ${Hover(css`
    opacity: 0.7;
  `)}
`;

const Selectable = styled(Clickable)<{
  $isSelected?: boolean;
}>`
  transition: all 0.1s ease;

  background-color: ${({ $isSelected }) =>
    $isSelected ? COLOR.PRIMARY : COLOR.WHITE};
  color: ${({ $isSelected: $isSelect }) =>
    $isSelect ? COLOR.WHITE : COLOR.GREY};
  border: 1px solid
    ${({ $isSelected }) =>
      $isSelected ? COLOR.PRIMARY : COLOR.LIGHT};
`;

function Normal({
  column,
  children,
  mobile,
  bgColor,
}: {
  column: string;
  children: ReactNode;
  mobile?: string;
  bgColor?: string;
}) {
  return (
    <Container $bgColor={bgColor}>
      <Grid $column={column} $mobile={mobile}>
        {children}
      </Grid>
    </Container>
  );
}

function Click({
  column,
  mobile,
  onClick,
  children,
  bgColor,
}: {
  column: string;
  mobile?: string;
  onClick?: () => void;
  children: ReactNode;
  bgColor?: string;
}) {
  return (
    <Clickable onClick={onClick} $bgColor={bgColor}>
      <Grid $column={column} $mobile={mobile}>
        {children}
      </Grid>
    </Clickable>
  );
}

function Select({
  column,
  mobile,
  isSelected,
  onClick,
  children,
  bgColor,
}: {
  column: string;
  mobile?: string;
  isSelected?: boolean;
  onClick?: () => void;
  children: ReactNode;
  bgColor?: string;
}) {
  return (
    <Selectable
      $isSelected={isSelected}
      onClick={onClick}
      $bgColor={bgColor}
    >
      <Grid $column={column} $mobile={mobile}>
        {children}
      </Grid>
    </Selectable>
  );
}

export default { Normal, Click, Select };
