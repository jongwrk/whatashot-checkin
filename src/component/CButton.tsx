import type React from "react";
import styled from "styled-components";
import { COLOR, PADDING, RADIUS } from "../common/theme";

interface ICButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  $bgColor?: string;
  $color?: string;
}

export const CButton = styled.button<ICButtonProps>`
  margin: 0;
  border: none;
  border-radius: ${RADIUS};
  outline: none;
  padding: ${PADDING.RECT};
  font-size: clamp(10px, 1.5vw, 12px);
  min-height: 32px;
  min-width: 60px;

  background-color: ${(props) =>
    props.$bgColor ?? "transparent"};
  color: ${(props) => props.$color ?? COLOR.GREY};

  cursor: pointer;

  &:hover {
    filter: opacity(0.8);
  }
`;
