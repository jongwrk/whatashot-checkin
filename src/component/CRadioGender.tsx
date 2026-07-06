import styled from "styled-components";
import { COLOR, RADIUS, SPACING } from "../common/theme";
import { AuthInput } from "../page/auth/auth.style";

interface CRadioGenderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  option?: {
    label: string;
    value: string;
  }[];
}

const Container = styled.div`
  display: flex;
  gap: 8px;
  background: #d9d9d9;
  border-radius: 16px;
`;

const HiddenRadio = styled.input`
  display: none;
`;

const Title = styled(AuthInput)`
  width: 20%;

  &:disabled {
    background-color: ${COLOR.WHITE};
  }
`;

const Label = styled.label<{ $selected: boolean }>`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: ${SPACING.RECT};
  border-radius: ${RADIUS};
  color: ${COLOR.GREY};
  border: none;
  margin: 0;
  font-size: small;

  transition: all 0.2s ease;
  background: ${({ $selected }) =>
    $selected ? "#FFFFFF" : "transparent"};
  box-shadow: ${({ $selected }) =>
    $selected ? "0 2px 8px rgba(0,0,0,0.08)" : "none"};

  cursor: pointer;
`;

export default function CRadioGender({
  name,
  option,
  value,
  onChange,
  ...props
}: CRadioGenderProps) {
  return (
    <Container>
      <Title placeholder="성별" disabled={true}></Title>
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
