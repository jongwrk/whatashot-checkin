import { Outlet, useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import { useState } from "react";
import { useShallow } from "zustand/shallow";
import {
  Content,
  Panel,
  Text,
} from "../common/common.style";
import { COLOR, WIDTH } from "../common/theme";
import { formatPhone } from "../common/util";
import { DAY_TEXT, GENDER_TEXT } from "../constant/common";
import type { IMember } from "../model/member";
import { useHomeStore } from "../store/home";
import CBadge from "./CBadge";
import CButton from "./CButton";
import CCard from "./CCard";
import CEmpty from "./CEmpty";
import CFooter from "./CFooter";
import CHeader from "./CHeader";
import CModal from "./CModal";
import NoticeAlert from "./NoticeAlert";
import ProfileModal from "./ProfileModal";
import ResultAlert from "./ResultAlert";

const Conatiner = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
  background-color: ${COLOR.WHITE};
`;

function CLayout({ isAuth = true }: { isAuth?: boolean }) {
  const { todayLastMemberList, searchMemberList } =
    useHomeStore(
      useShallow((state) => ({
        todayLastMemberList:
          state.homeData?.todayLastMemberList,
        searchMemberList: state.searchMemberList,
      })),
    );

  const nav = useNavigate();

  const [isShowSearch, setIsShowSearch] = useState(false);
  const [isShowProfile, setIsShowProfile] = useState(false);
  const [isShowNotice, setIsShowNotice] = useState(
    isAuth && Boolean(todayLastMemberList?.length),
  );
  const [isShowResult, setIsShowResult] = useState(false);
  const [searchList, setSearchList] = useState<IMember[]>(
    [],
  );

  async function handleSeacrh(keyword: string) {
    if (!keyword) {
      return;
    }

    const resultList = await searchMemberList(keyword);

    if (!resultList) {
      setIsShowResult(true);
      return;
    }

    setIsShowSearch(true);
    setSearchList(resultList);
  }

  function clickCard(id?: string) {
    if (!id) {
      return;
    }

    clickCloseSearch();

    nav(`/member/detail/${id}`, { replace: true });
  }

  function handleProfile() {
    setIsShowProfile(true);
  }

  function handleNotice() {
    setIsShowNotice(true);
  }

  function clickCloseSearch() {
    setSearchList([]);
    setIsShowSearch(false);
  }

  function clickCloseNotice() {
    setIsShowNotice(false);
  }

  function clickCloseProfile() {
    setIsShowProfile(false);
  }

  function clickCloseResult() {
    setIsShowResult(false);
  }

  return (
    <Conatiner>
      <CHeader
        isAuth={isAuth}
        clickProfile={handleProfile}
        clickNotice={handleNotice}
        onSearch={handleSeacrh}
      />
      <Outlet />
      {isShowSearch && (
        <CModal title="회원 검색 결과">
          <Content $width={WIDTH.MEDIUM}>
            {searchList.length ? (
              searchList.map((data, index) => (
                <CCard.Click
                  key={index}
                  column="1fr 1fr"
                  mobile="1fr"
                  onClick={() => clickCard(data.id)}
                >
                  <Panel>
                    <Text $align="left">
                      {data.name ?? "-"}
                      <CBadge>
                        {GENDER_TEXT[data.gender ?? ""]}
                      </CBadge>
                    </Text>
                    <Text $align="left">
                      {formatPhone(data.phone ?? "-")}
                    </Text>
                  </Panel>
                  <Text $align="left">
                    <br />
                    {data.targetDayList
                      ?.map((day) => DAY_TEXT[day])
                      .join(", ") ?? ""}
                  </Text>
                </CCard.Click>
              ))
            ) : (
              <CEmpty>⚠️ 회원을 찾을 수 없습니다.</CEmpty>
            )}
          </Content>

          <CButton.One
            $bgColor={COLOR.GREY}
            $color={COLOR.WHITE}
            onClick={clickCloseSearch}
          >
            확인
          </CButton.One>
        </CModal>
      )}
      {isShowNotice && (
        <NoticeAlert onClick={clickCloseNotice} />
      )}
      {isShowProfile && (
        <ProfileModal onClick={clickCloseProfile} />
      )}
      {isShowResult && (
        <ResultAlert
          title="회원 검색"
          children={
            <Text>
              회원을 찾을 수 없습니다. 다시 검색하세요.
            </Text>
          }
          onClick={clickCloseResult}
        />
      )}
      <CFooter />
    </Conatiner>
  );
}

export default CLayout;
