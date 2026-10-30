import { useState } from "react";
import {
  Content,
  Grid,
  InputLabel,
  RightPanel,
  Row,
  Text,
} from "../../../../common/common.style";
import { COLOR, WIDTH } from "../../../../common/theme";
import { convDateTime } from "../../../../common/util";
import CButton from "../../../../component/CButton";
import CCalendar from "../../../../component/CCalendar";
import CDropdown, {
  type CDropdownOption,
} from "../../../../component/CDropdown";
import CModal from "../../../../component/CModal";
import CTooltip from "../../../../component/CTooltip";
import {
  HOUR_LIST,
  MIN_LIST,
} from "../../../../constant/common";
import type { IMemberCheckinHistory } from "../../../../model/member";
import { useManagerStore } from "../../../../store/manager";

function HistoryModal({
  mode,
  data,
  onAdd,
  onRevert,
  onClose,
}: {
  mode: string;
  data?: IMemberCheckinHistory;
  onAdd?: (
    date: Date,
    mid: string,
    manager: string,
  ) => void;
  onRevert?: (
    date: Date,
    mid: string,
    manager: string,
    id?: string,
    utid?: string,
  ) => void;
  onClose: () => void;
}) {
  const managerList = useManagerStore(
    (state) => state.managerList,
  );

  const [isShowCalendar, setIsShowCalendar] =
    useState(false);
  const [checkinDt, setCheckinDt] = useState(
    mode === "ADD"
      ? new Date(new Date().setHours(12, 0, 0, 0))
      : data!.checkinDt!.toDate(),
  );

  const checkinHour = checkinDt.getHours();
  const checkinMin = checkinDt.getMinutes();
  const [hour, setHour] = useState<CDropdownOption>({
    id: checkinHour.toString(),
    label: checkinHour.toString(),
  });
  const [min, setMin] = useState<CDropdownOption>({
    id: checkinMin.toString(),
    label: checkinMin.toString().padStart(2, "0"),
  });

  const [reqManager, setReqManager] =
    useState<CDropdownOption>({
      id: data?.mid ?? "",
      label: data?.manager ?? "",
    });

  function clickCalendar() {
    setIsShowCalendar(true);
  }

  function clickClose() {
    setIsShowCalendar(false);
  }

  function handleCalendarSelect(date: Date) {
    const newDate = new Date(date);
    newDate.setHours(Number(hour.id));
    newDate.setMinutes(Number(min.id));

    setCheckinDt(newDate);
  }

  function selectHour(option: CDropdownOption) {
    setHour(option);

    const newDate = new Date(checkinDt);
    newDate.setHours(Number(option.id));

    setCheckinDt(newDate);
  }

  function selectMin(option: CDropdownOption) {
    setMin(option);

    const newDate = new Date(checkinDt);
    newDate.setMinutes(Number(option.id));

    setCheckinDt(newDate);
  }

  function selectManager(option: CDropdownOption) {
    setReqManager(option);
  }

  return (
    <CModal
      title={`회원상세 | 출석 기록 ${mode === "ADD" ? "추가" : "상세"}`}
      overflow="visible"
    >
      <Content $width={WIDTH.SMALL} $overflow="visible">
        <Row>
          <InputLabel>날짜</InputLabel>
          <Grid>
            <CTooltip.Position>
              <CButton.Text
                $bgColor={
                  mode === "EDIT"
                    ? COLOR.DISABLED
                    : COLOR.WHITE
                }
                onClick={clickCalendar}
                disabled={mode === "EDIT"}
              >
                <Text>{convDateTime(checkinDt)}</Text>
                <Text>📅</Text>
              </CButton.Text>

              {isShowCalendar && (
                <CTooltip.Content>
                  <CCalendar
                    title="출석일"
                    current={checkinDt}
                    onClose={clickClose}
                    onSelect={handleCalendarSelect}
                  />
                </CTooltip.Content>
              )}
            </CTooltip.Position>
          </Grid>
        </Row>
        <Row>
          <InputLabel>시간</InputLabel>
          <Grid $column="1fr 1fr">
            <Grid $column="3fr 1fr">
              <CDropdown
                selectedValue={hour}
                optionList={HOUR_LIST}
                onSelect={selectHour}
                placeholder="00"
                disabled={mode === "EDIT"}
              />
              <Text>시</Text>
            </Grid>
            <Grid $column="3fr 1fr">
              <CDropdown
                selectedValue={min}
                optionList={MIN_LIST}
                onSelect={selectMin}
                placeholder="00"
                disabled={mode === "EDIT"}
              />
              <Text>분</Text>
            </Grid>
          </Grid>
        </Row>
        <Row>
          <InputLabel>요청</InputLabel>
          <CDropdown
            selectedValue={reqManager}
            optionList={
              managerList?.map((manager) => ({
                id: manager.id ?? "",
                label: manager.name ?? "",
              })) ?? []
            }
            onSelect={selectManager}
            placeholder="담당자"
            disabled={data?.weight === -1}
          />
        </Row>
      </Content>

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
            onClick={() =>
              onAdd!(
                checkinDt,
                reqManager.id,
                reqManager.label,
              )
            }
          >
            추가
          </CButton.Normal>
        </RightPanel>
      ) : (
        <Grid $column="1fr 1fr">
          {data?.weight === 1 ? (
            <CButton.Border
              $color={COLOR.DANGER}
              $borderColor={COLOR.GREY}
              $align="left"
              onClick={() =>
                onRevert!(
                  new Date(),
                  reqManager.id,
                  reqManager.label,
                  data?.id,
                  data?.utid,
                )
              }
            >
              출석취소
            </CButton.Border>
          ) : (
            <div></div>
          )}
          <RightPanel>
            <CButton.Normal
              $bgColor={COLOR.GREY}
              $color={COLOR.WHITE}
              onClick={onClose}
            >
              닫기
            </CButton.Normal>
          </RightPanel>
        </Grid>
      )}
    </CModal>
  );
}

export default HistoryModal;
