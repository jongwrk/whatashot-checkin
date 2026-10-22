import styled, { css } from "styled-components";
//
import { Hover, Text } from "../../../common/common.style";
import { COLOR, DEVICE } from "../../../common/theme";
import type { SearchSortType } from "../../../type/common";

interface ITableHeader {
  $disabled: boolean;
  $align: string;
  $isShowMobile: boolean;
  onClick?: () => void;
}

const Header = styled.button<ITableHeader>`
  display: flex;
  background: none;
  border: none;
  gap: 2px;
  padding: 0;
  outline: 0;
  margin: 0;
  color: ${COLOR.GREY};
  justify-content: ${({ $align }) => $align};

  cursor: ${({ $disabled }) =>
    $disabled ? "default" : "pointer"};

  ${Hover(css<{ $disabled: boolean }>`
    opacity: ${({ $disabled }) => ($disabled ? 1 : 0.7)};
  `)}

  ${DEVICE.MOBILE} {
    display: ${({ $isShowMobile }) =>
      $isShowMobile ? "flex" : "none"};
  }
`;

function TableHeader({
  label,
  sortType = null,
  disabled = false,
  align = "center",
  isShowMobile = false,
  onClick,
}: {
  label: string;
  sortType?: SearchSortType;
  disabled?: boolean | null;
  align?: string;
  isShowMobile?: boolean;
  onClick?: () => void;
}) {
  return (
    <Header
      $isShowMobile={isShowMobile}
      $disabled={disabled ?? false}
      $align={align}
      onClick={onClick}
    >
      <Text>{label}</Text>
      <Text>
        {!disabled
          ? sortType === null
            ? "△"
            : sortType === "ASC"
              ? "▲"
              : "▼"
          : ""}
      </Text>
    </Header>
  );
}

export default TableHeader;
