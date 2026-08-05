import type React from "react";
import styled from "styled-components";
import { COLOR, PADDING, RADIUS } from "../common/theme";

interface ICButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  $bgColor?: string;
  $color?: string;
  $borderColor?: string;
}

export const CButton = styled.button<ICButtonProps>`
  margin: 0;
  border: none;
  outline: none;
  border-radius: ${RADIUS};
  padding: ${PADDING.RECT};
  min-height: 32px;
  min-width: 60px;

  background-color: ${(props) =>
    props.$bgColor ?? "transparent"};
  color: ${(props) => props.$color ?? COLOR.GREY};

  cursor: pointer;

  &:not(:disabled):hover {
    filter: opacity(0.8);
  }

  &:disabled {
    opacity: 0.7;
    cursor: default;
  }
`;
