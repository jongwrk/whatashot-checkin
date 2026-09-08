import type React from "react";
import styled from "styled-components";
//
import { transparentize } from "polished";
import { Title } from "../common/common.style";
import {
  COLOR,
  DEVICE,
  RADIUS,
  SPACING,
} from "../common/theme";

const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 997;
  background-color: ${transparentize(0.4, COLOR.GREY)};
`;

const Container = styled.div<{ $overflow?: string }>`
  display: grid;
  max-width: 1200px;
  max-height: 80%;
  height: fit-content;
  border-width: 1px;
  border-style: solid;
  border-color: ${COLOR.GREY};
  margin: ${SPACING.L};
  padding: ${SPACING.L};
  border-radius: ${RADIUS};
  background: ${COLOR.WHITE};

  overflow: ${({ $overflow }) => $overflow ?? "scroll"};

  ${DEVICE.MOBILE} {
    width: 100%;
    max-height: 90%;
  }
`;

const Content = styled.div`
  display: grid;
  background: ${COLOR.WHITE};
  border-radius: ${RADIUS};
  gap: ${SPACING.L};
`;

function CModal({
  title,
  overflow,
  children,
}: {
  title: string;
  overflow?: string;
  children: React.ReactNode;
}) {
  return (
    <Backdrop>
      <Container $overflow={overflow}>
        <Content>
          <Title>{title}</Title>
          {children}
        </Content>
      </Container>
    </Backdrop>
  );
}

export default CModal;
