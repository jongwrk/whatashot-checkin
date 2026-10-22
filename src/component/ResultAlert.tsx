import type { ReactNode } from "react";
import { COLOR } from "../common/theme";
import CButton from "./CButton";
import CModal from "./CModal";

function ResultAlert({
  title,
  children,
  onClick,
}: {
  title: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <CModal title={title}>
      {children}

      <CButton.One
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        확인
      </CButton.One>
    </CModal>
  );
}

export default ResultAlert;
