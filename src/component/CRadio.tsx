import styled, { css } from "styled-components";
//
import { HiddenRadio, Hover } from "../common/common.style";
import { COLOR, RADIUS, SPACING } from "../common/theme";

type CRadioOption<T = unknown> = {
  label: string;
  value: string;
} & T;

interface ICRadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  option?: {
    label: string;
    value: string;
  }[];
}

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: ${RADIUS};
  gap: ${SPACING.XS};
`;

const Label = styled.label<{
  $selected: boolean;
}>`
  display: flex;
  height: 36px;
  margin: 0;
  align-items: center;
  justify-content: center;
  outline: none;
  border-width: 1px;
  border-style: solid;
  font-family: "Pretendard", sans-serif;
  transition: all 0.2s ease;
  color: ${COLOR.GREY};
  border-radius: ${RADIUS};

  border-color: ${({ $selected }) =>
    $selected ? COLOR.LIGHT : "transparent"};
  background: ${({ $selected }) =>
    $selected ? COLOR.WHITE : "transparent"};
  box-shadow: ${({ $selected }) =>
    $selected ? "0 2px 8px rgba(0,0,0,0.08)" : "none"};

  cursor: pointer;

  ${Hover(css`
    background-color: ${COLOR.WHITE};
    opacity: 0.7;
  `)}
`;

function CRadio({
  name,
  option,
  value,
  onChange,
}: ICRadioProps) {
  return (
    <Container>
      {option!.map((option) => (
        <Label
          key={option.value}
          $selected={value === option.value}
        >
          <HiddenRadio
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={onChange}
          />
          {option.label}
        </Label>
      ))}
    </Container>
  );
}

export default CRadio;
export type { CRadioOption };
