import styled, { css } from "styled-components";
//
import { Hover } from "../common/common.style";
import {
  COLOR,
  HEIGHT,
  PADDING,
  RADIUS,
} from "../common/theme";

const Normal = styled.button<{
  $bgColor?: string;
  $color?: string;
  $align?: string;
}>`
  margin: 0;
  border: none;
  outline: none;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  min-width: 60px;
  max-width: 100%;
  height: ${HEIGHT.M};
  border-radius: ${RADIUS};
  padding: ${PADDING.RECT};

  margin-left: ${({ $align }) =>
    $align === "right" ? "auto" : 0};
  margin-right: ${({ $align }) =>
    $align === "left" ? "auto" : 0};
  background-color: ${({ $bgColor }) =>
    $bgColor ?? "transparent"};
  color: ${({ $color }) => $color ?? COLOR.GREY};

  ${Hover(css`
    &:not(:disabled):hover {
      cursor: pointer;
      filter: opacity(0.7);
    }
  `)}
`;

const Border = styled(Normal)<{
  $borderColor?: string;
}>`
  border: solid 1px
    ${({ $borderColor }) => $borderColor ?? COLOR.LIGHT};
`;

const One = styled(Normal)`
  justify-self: center;
`;

const Toggle = styled(Border)<{ $selected: boolean }>`
  border-color: ${COLOR.GREY};

  ${({ $selected }) =>
    $selected &&
    css`
      color: ${COLOR.WHITE};
      background-color: ${COLOR.PRIMARY};
      border-color: transparent;
    `}
`;

const Text = styled(Normal)<{ $disabled?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${Hover(css`
    &:not(:disabled):hover {
      filter: none;
    }
  `)}
`;

export default { Normal, Border, One, Toggle, Text };
