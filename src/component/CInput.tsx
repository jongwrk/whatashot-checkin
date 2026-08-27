import styled from "styled-components";
//
import {
  COLOR,
  HEIGHT,
  PADDING,
  RADIUS,
} from "../common/theme";

export const CInput = styled.input<{
  $borderColor?: string;
  $textAlign?: string;
}>`
  margin: 0;
  outline: none;
  font-family: "Pretendard", sans-serif;
  border-style: solid;
  border-width: 1px;
  height: ${HEIGHT.M};
  border-radius: ${RADIUS};
  padding: ${PADDING.RECT};
  color: ${COLOR.GREY};
  width: 100%;

  border-color: ${({ $borderColor }) =>
    $borderColor ?? "transparent"};
  text-align: ${({ $textAlign }) => $textAlign ?? "start"};

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;
