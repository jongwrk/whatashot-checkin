import styled, { css } from "styled-components";
//
import { HiddenRadio, Hover } from "../common/common.style";
import { COLOR, RADIUS, SPACING } from "../common/theme";

type CRadioOption<T = unknown> = {
  label: string;
  value: string;
} & T;

interface ICRadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  disabled?: boolean;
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
  $disabled?: boolean;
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
  background: ${({ $disabled, $selected }) =>
    $selected
      ? $disabled
        ? COLOR.DISABLED
        : COLOR.WHITE
      : "transparent"};
  box-shadow: ${({ $selected }) =>
    $selected ? "0 2px 8px rgba(0,0,0,0.08)" : "none"};

  cursor: ${({ $disabled }) =>
    $disabled ? "default" : "pointer"};

  ${({ $disabled }) =>
    !$disabled &&
    Hover(css`
      background-color: ${COLOR.WHITE};
      opacity: 0.7;
    `)}
`;

function CRadio({
  name,
  option,
  value,
  onChange,
  disabled,
}: ICRadioProps) {
  return (
    <Container>
      {option!.map((option) => (
        <Label
          key={option.value}
          $selected={value === option.value}
          $disabled={disabled}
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
