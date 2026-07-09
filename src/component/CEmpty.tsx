import type React from "react";
import styled from "styled-components";
//
import { SPACING } from "../common/theme";

const Container = styled.div`
  align-items: center;
  justify-items: center;
  text-align: center;
  padding: ${SPACING.XL};
`;

function CEmpty({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Container>{children}</Container>;
}

export default CEmpty;
