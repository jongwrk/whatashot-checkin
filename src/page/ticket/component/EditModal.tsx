import { useState } from "react";
import {
  Grid,
  RightPanel,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import type { ITicket } from "../../../model/ticket";
import Info from "./Info";

function EditModal({
  mode,
  data,
  onAdd,
  onSave,
  onDelete,
  onClose,
}: {
  mode: string;
  data?: ITicket;
  onAdd?: (ticketInfo: ITicket) => void;
  onSave?: (ticketInfo: ITicket) => void;
  onDelete?: (tid?: string) => void;
  onClose: () => void;
}) {
  const [ticketInfo, setTicketInfo] = useState<ITicket>(
    mode === "ADD"
      ? {
          format: "REGULAR",
          lesson: "PRIVATE",
          price: 240000,
          weeklyCount: 1,
          monthlyCount: 0,
          totalCount: 4,
          duration: 30,
          priceList: [],
        }
      : data!,
  );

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
            onClick={() => onAdd!(ticketInfo)}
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
            onClick={() => onDelete!(ticketInfo.id)}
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
              onClick={() => onSave!(ticketInfo)}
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
