import type React from "react";
import styled from "styled-components";
//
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
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 998;
`;

const Container = styled.div`
  display: grid;
  gap: ${SPACING.M};
  background: ${COLOR.WHITE};
  padding: ${SPACING.M};
  border-radius: ${RADIUS};
  margin: ${SPACING.M};
  overflow: scroll;
  max-width: 1200px;
  max-height: 85%;

  ${DEVICE.MOBILE} {
    width: 100%;
    max-height: 70%;
  }
`;

const Content = styled.div`
  background: ${COLOR.WHITE};
  border-radius: ${RADIUS};
  margin: ${SPACING.M};
  display: grid;
  gap: ${SPACING.M};
`;

function CModal({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Backdrop>
      <Container>
        <Content>{children}</Content>
      </Container>
    </Backdrop>
  );
}

export default CModal;
