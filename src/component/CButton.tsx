import styled from "styled-components";
//
import { COLOR } from "../common/theme";

const Button = styled.div`
  background-color: ${COLOR.PRIMARY};
`;

function CButton({
  label = "",
  color,
}: {
  label: string;
  color: string;
}) {
  return (
    <button style={{ backgroundColor: color }}>
      {label}
    </button>
  );
}

export default CButton;
