import { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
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
import { convDateTime } from "../../common/util";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import ResultAlert from "../../component/ResultAlert";
import { DAY_LIST, DAY_TEXT } from "../../constant/common";
import { RESPONSE_MESSAGE } from "../../constant/response";
import type { ITodayCheckin } from "../../model/home";
import type { IMember } from "../../model/member";
import { useHomeStore } from "../../store/home";
import { useManagerStore } from "../../store/manager";
import AddCheckinModal from "./component/AddCheckinModal";
import CheckinCard from "./component/CheckinCard";

function HomeIndex() {
  const { homeData, getHomeData, addCheckin, setCheckin } =
    useHomeStore(
      useShallow((state) => ({
        homeData: state.homeData,
        getHomeData: state.getHomeData,
        addCheckin: state.addCheckin,
        setCheckin: state.setCheckin,
      })),
    );

  const managerList = useManagerStore(
    (state) => state.managerList,
  );

  const [isShowAdd, setIsShowAdd] = useState(false);
  const [isShowAlert, setIsShowAlert] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  function clickAdd() {
    setIsShowAdd(true);
  }

  function clickClose() {
    setIsShowAdd(false);
  }

  async function clickSubmit(memberList: IMember[]) {
    if (!memberList.length) {
      return;
    }

    if (memberList.length > 10) {
      setAlertTitle("출석 추가");
      setAlertMessage(
        "출석은 한번에 최대 10명까지 추가할 수 있습니다.",
      );
      setIsShowAlert(true);
      return;
    }

    const idList: { id: string }[] = [];
    memberList.forEach((member) => {
      if (
        homeData?.todayCheckinList?.find(
          (todayCheckin) => todayCheckin.uid === member.id,
        )
      ) {
        setAlertTitle("출석 추가");
        setAlertMessage(
          "이미 출석을 예약한 회원은 추가할 수 없습니다.",
        );
        setIsShowAlert(true);
        return;
      }

      if (member.id) {
        idList.push({ id: member.id });
      }
    });

    const code = await addCheckin(idList);

    if (code === 200) {
      clickClose();
      return;
    }

    setAlertTitle("출석 추가");
    setAlertMessage(RESPONSE_MESSAGE[code!]);
  }

  function clickCloseAlert() {
    setIsShowAlert(false);
    setAlertTitle("");
    setAlertMessage("");
  }

  function validCheckin(data: ITodayCheckin) {
    if (!data.id) {
      setAlertTitle("출석 체크");
      setAlertMessage(
        "출석 기록 데이터가 올바르지 않습니다.",
      );
      return false;
    }

    if (!data.uid) {
      setAlertTitle("출석 체크");
      setAlertMessage(
        "출석 대상 회원 정보가 올바르지 않습니다.",
      );
      return false;
    }

    if (!data.utid) {
      setAlertTitle("출석 체크");
      setAlertMessage(
        "출석 대상 회원권이 올바르지 않습니다.",
      );
      return false;
    }

    if (
      !data.mid ||
      !managerList?.find(
        (manager) => manager.id === data.mid,
      )
    ) {
      setAlertTitle("출석 체크");
      setAlertMessage(
        "출석 요청 담당자 정보가 올바르지 않습니다.",
      );
      return false;
    }

    return true;
  }

  async function handleCheckin(
    data: ITodayCheckin,
    mode: string,
  ) {
    const isValid = validCheckin(data);

    if (!isValid) {
      setIsShowAlert(true);
      return;
    }

    const manager = managerList?.find(
      (manager) => manager.id === data.mid,
    );

    let code;

    if (mode === "CHECKIN") {
      code = await setCheckin(
        data.id!,
        data.uid!,
        data.utid!,
        data.mid!,
        manager!.name!,
        mode,
        1,
      );
    } else {
      code = await setCheckin(
        data.id!,
        data.uid!,
        data.utid!,
        data.mid!,
        manager!.name!,
        mode,
        -1,
      );
    }

    if (code !== 200) {
      setAlertTitle("출석 체크");
      setAlertMessage(RESPONSE_MESSAGE[code!]);
      setIsShowAlert(true);
    }
  }

  useEffect(() => {
    getHomeData();
  }, []);

  return (
    <Container>
      <Content>
        <Top $column="repeat(3, 1fr)">
          {homeData?.todayCheckinList?.length ? (
            <Text $align="left">
              출석{" "}
              <InnerText $color={COLOR.PRIMARY}>
                {
                  homeData?.todayCheckinList?.filter(
                    (e) => e.state === "CHECKIN",
                  ).length
                }{" "}
              </InnerText>
              / {homeData?.todayCheckinList?.length}
            </Text>
          ) : (
            <div />
          )}
          <Text>
            오늘 ({DAY_TEXT[DAY_LIST[new Date().getDay()]]})
            | {convDateTime(new Date())}
          </Text>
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
            {/* <CDropdown
              onSelect={() => {}}
              optionList={
                managerList?.map((manager) => ({
                  id: manager?.id ?? "",
                  label: manager?.name ?? "",
                })) ?? []
              }
              selectedValue={{ id: "", label: "" }}
            /> */}
            {homeData.todayCheckinList.map((data) => (
              <CheckinCard
                key={data.id}
                data={data}
                onCheckin={() =>
                  handleCheckin(data, "CHECKIN")
                }
                onRevert={() =>
                  handleCheckin(data, "CANCEL")
                }
              />
            ))}
          </Grid>
        ) : (
          <CEmpty>⚠️ 출석 예정 회원이 없습니다.</CEmpty>
        )}
      </Content>

      {isShowAlert && (
        <ResultAlert
          title={alertTitle}
          children={
            <Grid>
              <Text>{alertMessage}</Text>
            </Grid>
          }
          onClick={clickCloseAlert}
        />
      )}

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
