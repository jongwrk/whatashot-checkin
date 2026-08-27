import styled, { css } from "styled-components";
import { Hover } from "../common/common.style";
import {
  COLOR,
  DEVICE,
  PADDING,
  RADIUS,
} from "../common/theme";

const Container = styled.div<{ $selected: boolean }>`
  display: flex;
  height: 36px;
  align-items: center;
  justify-content: center;
  border-radius: ${RADIUS};
  padding: ${PADDING.RECT};
  transition: all 0.2s ease;

  background-color: ${({ $selected }) =>
    $selected ? COLOR.WHITE : "transparent"};

  cursor: pointer;

  ${Hover(css`
    background-color: ${COLOR.WHITE};
    opacity: 0.7;
  `)}

  ${DEVICE.MOBILE} {
    height: 28px;
  }
`;

function CToggle({
  label,
  value,
  selected = false,
  onClick,
}: {
  label: string;
  value: string;
  selected?: boolean;
  onClick: (value: string) => void;
}) {
  function clickToggle() {
    onClick(value);
  }

  return (
    <Container
      onClick={clickToggle}
      $selected={selected ?? false}
    >
      {label}
    </Container>
  );
}

export default CToggle;
