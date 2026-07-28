import styled from "styled-components";
import { COLOR, PADDING, RADIUS } from "../common/theme";

interface ICSearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  $bgColor: string;
  $color: string;
}

export const CSearch = styled.input<ICSearchProps>`
  margin: 0;
  font-family: "Pretendard", sans-serif;
  font-size: clamp(11px, 1.5vw, 13px);
  outline: none;
  border: 1px solid ${COLOR.LIGHT};
  border-radius: ${RADIUS};
  appearance: none;
  padding: ${PADDING.RECT};
  max-height: 32px;

  &::placeholder {
    color: ${(props) => props.$color};
    opacity: 0.8;
  }

  background-color: ${(props) => props.$bgColor};
  color: ${(props) => props.$color};
`;
