import styled from "styled-components";
import { COLOR, DEVICE } from "../../../common/theme";

interface ITableHeader {
  disabled: boolean;
  align: string;
  $isShowMobile: boolean;
  onClick?: () => void;
}

const Header = styled.button<ITableHeader>`
  display: flex;
  gap: 2px;
  justify-content: ${({ align }) => align};
  background: none;
  border: none;
  color: ${COLOR.GREY};

  cursor: ${({ disabled }) =>
    disabled ? "default" : "pointer"};

  &:hover {
    opacity: ${({ disabled }) => (disabled ? 1 : 0.8)};
  }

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
  sortType?: "asc" | "desc" | null;
  disabled?: boolean | null;
  align?: string;
  isShowMobile?: boolean;
  onClick?: () => void;
}) {
  return (
    <Header
      $isShowMobile={isShowMobile}
      onClick={onClick}
      disabled={disabled ?? false}
      align={align}
    >
      <p>{label}</p>
      <p>
        {!disabled
          ? sortType === null
            ? "△"
            : sortType === "asc"
              ? "▲"
              : "▼"
          : ""}
      </p>
    </Header>
  );
}

export default TableHeader;
