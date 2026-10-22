import {
  Content,
  Grid,
  InputLabel,
  RightPanel,
  Row,
  Text,
} from "../../../../common/common.style";
import { COLOR, WIDTH } from "../../../../common/theme";
import CButton from "../../../../component/CButton";
import CCalendar from "../../../../component/CCalendar";
import CDropdown from "../../../../component/CDropdown";
import CModal from "../../../../component/CModal";
import CTooltip from "../../../../component/CTooltip";
import { useLoadingStore } from "../../../../store/loading";
import type { CheckinActionType } from "../../../../type/checkin";

function HistoryModal({
  mode,
  data,
  onClose,
}: {
  mode: string;
  data?: {
    cdt: string;
    time: string;
    action: CheckinActionType;
    manager: string;
  };
  onClose: () => void;
}) {
  const { testLoading } = useLoadingStore();

  console.log(data);

  // const [history, setHistory] = useState(data ?? {});

  function clickAdd() {
    testLoading();

    /// call api

    onClose();
  }

  function clickRevert() {
    testLoading();

    /// call api

    onClose();
  }

  return (
    <CModal
      title={`회원상세 | 출석 기록 ${mode === "ADD" ? "추가" : "상세"}`}
    >
      <Content $width={WIDTH.SMALL}>
        <Row>
          <InputLabel>날짜</InputLabel>
          <Grid>
            <CTooltip.Position>
              <CButton.Text $bgColor={COLOR.WHITE}>
                <Text>2026-12-31</Text>
                <Text>📅</Text>
              </CButton.Text>

              {false && (
                <CTooltip.Content>
                  <CCalendar
                    title="유효기간 | 시작일"
                    current={new Date()}
                    onClose={() => {}}
                    onSelect={() => {}}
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
                selectedValue={null}
                optionList={[]}
                onSelect={() => {}}
                placeholder="00"
              />
              <Text>시</Text>
            </Grid>
            <Grid $column="3fr 1fr">
              <CDropdown
                selectedValue={null}
                optionList={[]}
                onSelect={() => {}}
                placeholder="00"
              />
              <Text>분</Text>
            </Grid>
          </Grid>
        </Row>
        {mode === "EDIT" && (
          <Row>
            <InputLabel>요청</InputLabel>
            <CDropdown
              selectedValue={null}
              optionList={[]}
              onSelect={() => {}}
              placeholder="담당자"
            />
          </Row>
        )}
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
            onClick={clickAdd}
          >
            추가
          </CButton.Normal>
        </RightPanel>
      ) : (
        <Grid $column="1fr 1fr">
          <CButton.Border
            $color={COLOR.DANGER}
            $borderColor={COLOR.GREY}
            $align="left"
            onClick={clickRevert}
          >
            출석취소
          </CButton.Border>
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
