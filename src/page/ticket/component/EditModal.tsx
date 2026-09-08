import { useState } from "react";
import type { ITicketInfo } from "..";
import {
  Grid,
  RightPanel,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import { useLoadingStore } from "../../../store/loading";
import Info from "./Info";

function EditModal({
  mode,
  data,
  onClose,
}: {
  mode: string;
  data?: ITicketInfo;
  onClose: () => void;
}) {
  const { testLoading } = useLoadingStore();

  const [ticketInfo, setTicketInfo] = useState<ITicketInfo>(
    data ?? {
      isRegular: true,
      isGroup: false,
      price: 240000,
      weeklyCount: 1,
      totalCount: 4,
      managerList: [],
    },
  );

  function clickSave() {
    testLoading();

    /// call api
    console.log(ticketInfo);

    onClose();
  }

  function clickAdd() {
    testLoading();

    /// call api
    console.log(ticketInfo);

    onClose();
  }

  function clickDelete() {
    testLoading();

    /// call api

    onClose();
  }

  return (
    <CModal title="회원권 상세 정보">
      <Info data={ticketInfo} setData={setTicketInfo} />
      {mode === "ADD" ? (
        <RightPanel>
          <CButton.Border
            $borderColor={COLOR.GREY}
            onClick={onClose}
          >
            취소
          </CButton.Border>
          <CButton.Normal
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickAdd}
          >
            등록
          </CButton.Normal>
        </RightPanel>
      ) : (
        <Grid $column="1fr 1fr">
          <CButton.Border
            $color={COLOR.DANGER}
            $borderColor={COLOR.GREY}
            $align="left"
            onClick={clickDelete}
          >
            삭제
          </CButton.Border>
          <RightPanel>
            <CButton.Normal
              $bgColor={COLOR.GREY}
              $color={COLOR.WHITE}
              onClick={onClose}
            >
              닫기
            </CButton.Normal>
            <CButton.Normal
              $bgColor={COLOR.PRIMARY}
              $color={COLOR.WHITE}
              onClick={clickSave}
            >
              저장
            </CButton.Normal>
          </RightPanel>
        </Grid>
      )}
    </CModal>
  );
}

export default EditModal;
