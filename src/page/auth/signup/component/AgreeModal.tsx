import styled from "styled-components";
//
import type React from "react";
import {
  COLOR,
  DEVICE,
  RADIUS,
  SPACING,
} from "../../../../common/theme";
import CButton from "../../../../component/CButton";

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
  z-index: 999;
`;

const Container = styled.div`
  display: grid;
  gap: ${SPACING.M};
  background: ${COLOR.WHITE};
  padding: ${SPACING.L};
  border-radius: ${RADIUS};
  margin: ${SPACING.M};
  overflow: auto;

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

function AgreeModal({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Backdrop>
      <Container>
        <Content>{children}</Content>
        <CButton
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          style={{ justifySelf: "center" }}
        >
          동의
        </CButton>
      </Container>
    </Backdrop>
  );
}

export default AgreeModal;
