import { useEffect, useState } from "react";
//
import { useShallow } from "zustand/shallow";
import {
  Container,
  Content,
  Grid,
  InnerText,
  Text,
  Top,
} from "../../common/common.style";
import { COLOR } from "../../common/theme";
import { convDateTime } from "../../common/util";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { useHomeStore } from "../../store/home";
import { useLoadingStore } from "../../store/loading";
import AddCheckinModal from "./component/AddCheckinModal";
import CheckinCard from "./component/CheckinCard";

function HomeIndex() {
  const { homeData, getHomeData } = useHomeStore(
    useShallow((state) => ({
      homeData: state.homeData,
      getHomeData: state.getHomeData,
    })),
  );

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
    if (!homeData) {
      getHomeData();
    }
  }, [homeData]);

  return (
    <Container>
      <Content>
        <Top $column="repeat(3, 1fr)">
          <Text $align="left">
            {homeData?.todayCheckinList?.length ? (
              <InnerText>
                출석{" "}
                {
                  homeData?.todayCheckinList?.filter(
                    (e) => e.state === "CHECKIN",
                  ).length
                }{" "}
                / {homeData?.todayCheckinList?.length}
              </InnerText>
            ) : (
              ""
            )}
          </Text>
          <Text>오늘 | {convDateTime(new Date())}</Text>
          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            출석 추가➕
          </CButton.Normal>
        </Top>

        {homeData?.todayCheckinList?.length ? (
          <Grid>
            {homeData.todayCheckinList.map((data) => (
              <CheckinCard key={data.id} data={data} />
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
