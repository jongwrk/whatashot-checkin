import type React from "react";
import styled from "styled-components";
//
import { HEIGHT, SPACING } from "../common/theme";

const Container = styled.div`
  align-items: center;
  align-content: center;
  justify-items: center;
  text-align: center;
  height: ${HEIGHT.M};
  margin-block: ${SPACING.XL};
`;

function CEmpty({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Container>{children}</Container>;
}

export default CEmpty;
