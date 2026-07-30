import styled from "styled-components";
import { COLOR, PADDING, RADIUS } from "../common/theme";

interface ICSearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  $bgColor: string;
  $borderColor?: string;
  $color: string;
}

export const CSearch = styled.input<ICSearchProps>`
  margin: 0;
  font-family: "Pretendard", sans-serif;
  outline: none;
  border-radius: ${RADIUS};
  appearance: none;
  padding: ${PADDING.RECT};
  max-height: 32px;

  &::placeholder {
    color: ${(props) => props.$color};
    opacity: 0.8;
  }

  border: 1px solid
    ${(props) => props.$borderColor ?? COLOR.LIGHT};
  background-color: ${(props) => props.$bgColor};
  color: ${(props) => props.$color};
`;
