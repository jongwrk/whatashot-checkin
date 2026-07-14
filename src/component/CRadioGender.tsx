import styled from "styled-components";
import {
  COLOR,
  PADDING,
  RADIUS,
  SPACING,
} from "../common/theme";
import { HiddenRadio } from "./component.style";

interface CRadioGenderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  option?: {
    label: string;
    value: string;
  }[];
  $borderColor: string;
  $bgColor: string;
}

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: ${RADIUS};
  gap: ${SPACING.M};
`;

const Label = styled.label<{
  $selected: boolean;
  $borderColor: string;
  $bgColor: string;
}>`
  border-radius: ${RADIUS};
  color: ${COLOR.GREY};
  border: ${({ $selected, $borderColor }) =>
    `${$selected ? $borderColor : "transparent"} solid 1px`};
  outline: none;
  margin: 0;
  font-size: clamp(11px, 1.5vw, 13px);
  font-family: "Pretendard", sans-serif;
  text-align: center;
  padding: ${PADDING.RECT};

  transition: all 0.2s ease;
  background: ${({ $selected, $bgColor }) =>
    $selected ? $bgColor : "transparent"};
  box-shadow: ${({ $selected }) =>
    $selected ? "0 2px 8px rgba(0,0,0,0.08)" : "none"};

  cursor: pointer;
`;

function CRadioGender({
  name,
  option,
  value,
  $borderColor,
  $bgColor,
  onChange,
}: CRadioGenderProps) {
  return (
    <Container>
      {option!.map((option) => (
        <Label
          key={option.value}
          $selected={value === option.value}
          $borderColor={$borderColor}
          $bgColor={$bgColor}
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

export default CRadioGender;
