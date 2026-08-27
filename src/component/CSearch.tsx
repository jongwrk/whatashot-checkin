import styled from "styled-components";
//
import { Text } from "../common/common.style";
import {
  COLOR,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../common/theme";
import CButton from "./CButton";

interface ICSearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  $bgColor?: string;
  $borderColor?: string;
  ref?: React.RefObject<HTMLInputElement | null>;
  onClick?: () => void;
}

const SearchBox = styled.div<{ $borderColor?: string }>`
  display: grid;
  grid-template-columns: auto 12px auto;
  border-radius: ${RADIUS};
  font-size: ${FONTSIZE.S};
  min-height: 40px;

  border-style: solid;
  border-width: 1px;
  border-color: ${({ $borderColor }) => $borderColor};

  &:focus-within {
    border-color: ${({ $borderColor }) =>
      $borderColor === "transparent"
        ? COLOR.WHITE
        : COLOR.PRIMARY};
  }
`;

const SearchInput = styled.input<ICSearchProps>`
  display: flex;
  outline: none;
  appearance: none;
  border: none;
  min-width: 0;
  align-content: center;

  padding-left: ${SPACING.S};
  border-radius: ${RADIUS};
  color: ${COLOR.GREY};
  caret-color: ${COLOR.GREY};

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;

const SearchButton = styled(CButton.Normal)`
  align-self: center;
  min-width: 0;
`;

function CSearch(props?: ICSearchProps) {
  return (
    <SearchBox
      $borderColor={props?.$borderColor ?? "transparent"}
    >
      <SearchInput
        ref={props?.ref}
        value={props?.value}
        maxLength={props?.maxLength ?? 13}
        placeholder={props?.placeholder}
        onChange={props?.onChange}
        onKeyDown={props?.onKeyDown}
      />
      <Text>|</Text>
      <SearchButton onClick={props?.onClick}>
        🔍
      </SearchButton>
    </SearchBox>
  );
}

export default CSearch;
