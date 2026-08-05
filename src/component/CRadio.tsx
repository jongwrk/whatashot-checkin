import styled from "styled-components";
import { COLOR, RADIUS, SPACING } from "../common/theme";
import { HiddenRadio } from "./component.style";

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
  gap: ${SPACING.M};
`;

const Label = styled.label<{
  $selected: boolean;
}>`
  display: flex;
  margin: 0;
  height: 36px;
  outline: none;
  justify-content: center;
  align-items: center;
  font-family: "Pretendard", sans-serif;
  border-width: 1px;
  border-style: solid;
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
