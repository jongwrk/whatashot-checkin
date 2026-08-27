import type React from "react";
import styled from "styled-components";
//
import { HEIGHT } from "../common/theme";

const Container = styled.div`
  align-items: center;
  align-content: center;
  justify-items: center;
  text-align: center;
  height: ${HEIGHT.M};
`;

function CEmpty({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Container>{children}</Container>;
}

export default CEmpty;
