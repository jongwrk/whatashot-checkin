import { useEffect, useState } from "react";
//
import {
  Container,
  Content,
  Grid,
  InnerText,
  Text,
  Top,
} from "../../common/common.style";
import { COLOR } from "../../common/theme";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { useLoadingStore } from "../../store/loading";
import AddCheckinModal from "./component/AddCheckinModal";
import CheckinCard from "./component/CheckinCard";

function HomeIndex() {
  const tmpList: any[] = [
    {
      gender: "FEMALE",
      name: "김김김",
      phone: "010-1234-1234",
      ticket: "🟧[정규/개인] 주 2회 | 총 8회",
      remainCount: 8,
      startDt: "2026-01-01",
      endDt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "MALE",
      name: "김김김",
      phone: "010-1234-1234",
      ticket: "⬛[쿠폰/개인] 주 2회 | 총 8회",
      remainCount: 8,
      startDt: "2026-01-01",
      endDt: "2026-12-31",
      isCheckined: false,
    },
    {
      gender: "FEMALE",
      name: "김김김",
      phone: "010-1234-1234",
      ticket: "🟧[정규/그룹] 주 2회 | 총 8회",
      remainCount: 8,
      startDt: "2026-01-01",
      endDt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "MALE",
      name: "김김김",
      phone: "010-1234-1234",
      ticket: "⬛[쿠폰/개인] 주 2회 | 총 8회",
      remainCount: 8,
      startDt: "2026-01-01",
      endDt: "2026-12-31",
      isCheckined: false,
    },
  ];

  const { testLoading } = useLoadingStore();

  const [isShowAdd, setIsShowAdd] = useState(false);

  function clickAdd() {
    setIsShowAdd(true);
  }

  function clickClose() {
    setIsShowAdd(false);
  }

  function clickSubmit(idList: string[]) {
    if (idList.length) {
      console.log(idList);
    }

    clickClose();
    testLoading();
  }

  useEffect(() => {
    testLoading();
  }, []);

  function clickCheckin() {}

  function clickCancel() {}

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <Container>
      <Content>
        <Top $column="repeat(3, 1fr)">
          <Text $align="left">
            출석{" "}
            <InnerText $color={COLOR.PRIMARY}>8</InnerText>{" "}
            / 10 명{" "}
          </Text>
          <Text>오늘 | 2026-01-01</Text>
          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            출석 추가➕
          </CButton.Normal>
        </Top>

        {tmpList.length > 0 ? (
          <Grid>
            {tmpList.map((data, index) => (
              <CheckinCard key={index} data={data} />
            ))}
          </Grid>
        ) : (
          <CEmpty>⚠️ 출석 예정 회원이 없습니다.</CEmpty>
        )}
      </Content>

      {isShowAdd && (
        <AddCheckinModal
          onCancel={clickClose}
          onSubmit={clickSubmit}
        />
      )}
    </Container>
  );
}
export default HomeIndex;
