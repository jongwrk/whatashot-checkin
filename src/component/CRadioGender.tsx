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
}

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: ${RADIUS};
  gap: ${SPACING.M};
`;

const Label = styled.label<{ $selected: boolean }>`
  border-radius: ${RADIUS};
  color: ${COLOR.GREY};
  border: none;
  outline: none;
  margin: 0;
  font-size: small;
  color: ${COLOR.GREY};
  text-align: center;
  padding: ${PADDING.RECT};

  transition: all 0.2s ease;
  background: ${({ $selected }) =>
    $selected ? "#FFFFFF" : "transparent"};
  box-shadow: ${({ $selected }) =>
    $selected ? "0 2px 8px rgba(0,0,0,0.08)" : "none"};

  cursor: pointer;
`;

function CRadioGender({
  name,
  option,
  value,
  onChange,
}: CRadioGenderProps) {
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

export default CRadioGender;
