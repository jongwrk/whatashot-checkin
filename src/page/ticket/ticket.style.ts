import styled from "styled-components";

export const Unit = styled.text`
  align-content: center;
  text-align: center;
`;

export const DynamicDiv = styled.div<{
  display: string;
  col: string;
  gap?: string;
}>`
  display: ${({ display }) => display};
  grid-template-columns: ${({ col }) => col};
  gap: ${({ gap }) => gap ?? 0};
`;
