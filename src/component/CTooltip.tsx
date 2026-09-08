import { transparentize } from "polished";
import type { ReactNode } from "react";
import styled from "styled-components";
import { COLOR, RADIUS, SPACING } from "../common/theme";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 997;
  background-color: ${transparentize(0.4, COLOR.GREY)};
`;

const Position = styled.div`
  position: relative;
  display: grid;
`;

const Container = styled.div`
  position: fixed;
  min-width: 200px;
  z-index: 998;
  bottom: 50%;
  left: 50%;
  white-space: nowrap;
  border-width: 1px;
  border-style: solid;
  border-radius: ${RADIUS};
  background-color: ${COLOR.WHITE};
  border-color: ${COLOR.GREY};
  padding: ${SPACING.L};
  transform: translateX(-50%) translateY(50%);
`;

function Content({ children }: { children: ReactNode }) {
  return (
    <>
      <Overlay />
      <Container>{children}</Container>
    </>
  );
}

export default { Position, Content };
