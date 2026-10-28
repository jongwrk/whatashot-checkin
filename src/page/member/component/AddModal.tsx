import { useState } from "react";
import {
  Content,
  RightPanel,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import type { IMember } from "../../../model/member";
import Info from "./Info";

function AddModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (memberInfo: IMember | null) => void;
}) {
  const [data, setData] = useState<IMember | null>(null);

  return (
    <CModal title="신규 회원 등록">
      <Content $overflow="visible">
        <Info data={data} setData={setData} />
      </Content>

      <RightPanel>
        <CButton.Border
          $borderColor={COLOR.GREY}
          onClick={onCancel}
        >
          취소
        </CButton.Border>
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={() => onSubmit(data)}
        >
          등록
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddModal;
