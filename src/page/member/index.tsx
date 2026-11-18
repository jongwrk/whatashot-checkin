import {
  useEffect,
  useState,
  type ChangeEvent,
} from "react";
import styled from "styled-components";
import { useShallow } from "zustand/shallow";
//
import {
  Container,
  Content,
  Grid,
  InnerText,
  Panel,
  SubTitle,
  Text,
  Top,
} from "../../common/common.style";
import {
  COLOR,
  DEVICE,
  FONTSIZE,
  HEIGHT,
  RADIUS,
  SPACING,
} from "../../common/theme";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import CSearch from "../../component/CSearch";
import CTooltip from "../../component/CTooltip";
import ResultAlert from "../../component/ResultAlert";
import {
  MEMBER_STATE_LIST,
  MEMBER_STATE_TEXT,
} from "../../constant/member";
import { RESPONSE_MESSAGE } from "../../constant/response";
import {
  TICKET_TYPE_LIST,
  TICKET_TYPE_TEXT,
} from "../../constant/ticket";
import type { IMember } from "../../model/member";
import { useLoadingStore } from "../../store/loading";
import { useManagerStore } from "../../store/manager";
import { useMemberStore } from "../../store/member";
import type {
  SearchOrderbyType,
  SearchSortType,
} from "../../type/common";
import type { MemberStateType } from "../../type/member";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../../type/ticket";
import AddModal from "./component/AddModal";
import Card from "./component/Card";
import TableHeader from "./component/TableHeader";

const SearchBar = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  background-color: ${COLOR.WHITE};
  border-radius: ${RADIUS};
  padding: ${SPACING.XS};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr;
  }
`;

const FilterBar = styled.div`
  display: grid;
  grid-template-columns: auto auto auto;
  margin-left: auto;
  gap: 4px;

  ${DEVICE.MOBILE} {
    margin-left: 0;
    margin-right: auto;
  }
`;

const ToolBar = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  justify-content: space-between;
  font-size: ${FONTSIZE.S};
  padding-inline-start: ${SPACING.XS};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr;
  }
`;

const PageBar = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-left: auto;
  gap: ${SPACING.XS};
  min-height: ${HEIGHT.M};

  ${DEVICE.MOBILE} {
    margin-left: 0;
  }
`;

const TableHeaderBar = styled(Grid)`
  grid-template-columns: 2fr 1fr 3fr 2fr 1fr 1fr;
  background-color: ${COLOR.WHITE};
  border-radius: ${RADIUS};
  gap: ${SPACING.XS};
  padding: ${SPACING.S};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr 1fr 2fr;
  }
`;

function MemberIndex() {
  const { testLoading } = useLoadingStore();
  const {
    count,
    searchCount,
    memberList,
    setSearchCondition,
    searchMemberList,
    addMember,
  } = useMemberStore(
    useShallow((state) => ({
      count: state.count,
      searchCount: state.searchCount,
      memberList: state.memberList,
      setSearchCondition: state.setSearchCondition,
      searchMemberList: state.searchMemberList,
      addMember: state.addMember,
    })),
  );

  const { managerList, getManagerList } = useManagerStore(
    useShallow((state) => ({
      managerList: state.managerList,
      getManagerList: state.getManagerList,
    })),
  );

  const [isShowAddModal, setisShowAddModal] =
    useState(false);
  const [isShowStateTip, setIsShowStateTip] =
    useState(false);
  const [isShowManagerTip, setIsShowManagerTip] =
    useState(false);
  const [isShowTicketTip, setIsShowTicketTip] =
    useState(false);
  const [isShowAlert, setIsShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const [searchName, setSearchName] = useState("");
  const [orderBy, setOrderBy] =
    useState<SearchOrderbyType>("NAME");
  const [sortType, setSortType] =
    useState<SearchSortType>(null);
  const [filterState, setFilterState] =
    useState<MemberStateType>("ALL");
  const [filterManager, setFilterManager] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [filterTicket, setFilterTicket] = useState<
    string | null
  >(null);
  const [pageDirection, setPageDirection] =
    useState("NEXT");
  const [page, setPage] = useState(1);

  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setSearchName(newInput);
  }

  const sortedMemberList = [...(memberList ?? [])].sort(
    (a, b) => {
      if (sortType === null) {
        return 0;
      }

      let compA: any;
      let compB: any;

      if (orderBy === "NAME") {
        compA = a.name ?? "";
        compB = b.name ?? "";
      } else if (orderBy === "EXPIRE") {
        compA = a.ticket?.endDt?.toMillis() ?? -1;
        compB = b.ticket?.endDt?.toMillis() ?? -1;
      } else if (orderBy === "REMAIN_COUNT") {
        compA = a.ticket?.remainCount ?? 0; // 잔여회차 필드명
        compB = b.ticket?.remainCount ?? 0;
      }

      if (compA < compB) {
        return sortType === "ASC" ? -1 : 1;
      }
      if (compA > compB) {
        return sortType === "ASC" ? 1 : -1;
      }
      return 0;
    },
  );

  function clickSearch() {
    const name = searchName === "" ? null : searchName;
    const mid = filterManager?.id ?? "ALL";
    const lastId =
      memberList?.length && memberList.length === 20
        ? (memberList[memberList.length - 1].id ?? null)
        : null;
    const format =
      filterTicket === null
        ? "ALL"
        : (filterTicket.split("_")[0] as TicketFormatType);
    const lesson =
      filterTicket === null
        ? "ALL"
        : (filterTicket.split("_")[1] as TicketLessonType);

    setSearchCondition(
      name,
      filterState,
      mid,
      lastId,
      pageDirection,
      format,
      lesson,
    );

    searchMemberList();
  }

  function keydownEnter(
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Enter") {
      clickSearch();
    }
  }

  function clickAdd() {
    setisShowAddModal(true);
  }

  function clickNext() {
    if (memberList && memberList.length < 20) {
      return;
    }

    setPageDirection("NEXT");
    setPage((prev) => (prev += 1));
    clickSearch();
  }

  function clickPrev() {
    if (page === 1) {
      return;
    }

    setPageDirection("PREV");
    setPage((prev) => (prev -= 1));
    clickSearch();
  }

  function clickOpenTip(filter: string) {
    if (filter === "STATE") {
      setIsShowStateTip(true);
      return;
    }

    if (filter === "MANAGER") {
      setIsShowManagerTip(true);
      return;
    }

    if (filter === "TICKET") {
      setIsShowTicketTip(true);
      return;
    }
  }

  function clickCloseTip() {
    if (isShowStateTip) {
      setIsShowStateTip(false);
      return;
    }

    if (isShowManagerTip) {
      setIsShowManagerTip(false);
      return;
    }

    if (isShowTicketTip) {
      setIsShowTicketTip(false);
      return;
    }
  }

  function clickFilterState(state: MemberStateType) {
    setFilterState(state);
    clickCloseTip();
  }

  function clickFilterManager(
    manager: {
      id: string;
      name: string;
    } | null,
  ) {
    setFilterManager(manager);
    clickCloseTip();
  }

  function clickFilterTicket(ticket: string | null) {
    setFilterTicket(ticket);
    clickCloseTip();
  }

  function clickClose() {
    setisShowAddModal(false);
  }

  function validMemberInfo(memberInfo: IMember | null) {
    if (!memberInfo) {
      setAlertMessage(
        "정보를 찾을 수 없습니다.\n다시 입력해주세요.",
      );
      return false;
    }

    if (
      !memberInfo?.name ||
      memberInfo.name.includes(" ")
    ) {
      setAlertMessage(
        "이름은 공백을 포함하거나 입력할 수 없습니다.",
      );
      return false;
    }

    if (
      !memberInfo.phone ||
      memberInfo.phone.includes(" ")
    ) {
      setAlertMessage(
        "연락처는 공백을 포함하거나 입력할 수 없습니다.",
      );
      return false;
    }

    if (memberInfo.phone.length < 13) {
      setAlertMessage("연락처 형식이 옳바르지 않습니다.");
      return false;
    }

    if (!memberInfo?.gender) {
      setAlertMessage("성별을 지정하세요.");
      return false;
    }

    if (!memberInfo.mid) {
      setAlertMessage("담당자를 지정하세요.");
      return false;
    }

    return true;
  }

  async function onSubmit(memberInfo: IMember | null) {
    const isValid = validMemberInfo(memberInfo);
    if (!isValid) {
      setIsShowAlert(true);
      return;
    }

    const code = await addMember(
      memberInfo?.name!,
      memberInfo?.phone!,
      memberInfo?.mid!,
      memberInfo?.gender!,
      memberInfo?.memo ?? "",
      memberInfo?.targetDayList ?? [],
    );

    if (code === 200) {
      clickClose();
      return;
    }

    setAlertMessage(RESPONSE_MESSAGE[code!]);
    setIsShowAlert(true);
  }

  function handleSort(key: SearchOrderbyType) {
    testLoading();

    if (orderBy === key) {
      setSortType((prev) =>
        prev === null
          ? "ASC"
          : prev === "ASC"
            ? "DESC"
            : null,
      );
    } else {
      setOrderBy(key);
      setSortType("ASC");
    }
  }

  useEffect(() => {
    searchMemberList();
  }, []);

  useEffect(() => {
    if (!managerList) {
      getManagerList();
    }
  }, [managerList]);

  return (
    <Container>
      <Content>
        <Top $column="1fr 1fr">
          <Text $align="left">
            총 회원
            <InnerText $color={COLOR.PRIMARY}>
              {count}
            </InnerText>
            명
          </Text>
          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            신규 회원 등록➕
          </CButton.Normal>
        </Top>

        <SearchBar>
          <CSearch
            color={COLOR.GREY}
            $bgColor={COLOR.WHITE}
            placeholder="회원 검색"
            onClick={clickSearch}
            onKeyDown={keydownEnter}
            value={searchName}
            onChange={changeInput}
          />

          <CTooltip.Position>
            <FilterBar>
              <CButton.Border
                onClick={() => clickOpenTip("STATE")}
              >
                상태▸ {MEMBER_STATE_TEXT[filterState]}
              </CButton.Border>
              {isShowStateTip && (
                <CTooltip.Content>
                  <Panel $gap={SPACING.L}>
                    <SubTitle>검색필터 | 상태</SubTitle>
                    <Grid>
                      {MEMBER_STATE_LIST.map(
                        (state, index) => (
                          <CButton.Toggle
                            key={index}
                            $selected={
                              filterState === state
                            }
                            onClick={() =>
                              clickFilterState(state)
                            }
                          >
                            {MEMBER_STATE_TEXT[state]}
                          </CButton.Toggle>
                        ),
                      )}
                    </Grid>
                    <CButton.One
                      $bgColor={COLOR.GREY}
                      $color={COLOR.WHITE}
                      onClick={clickCloseTip}
                    >
                      닫기
                    </CButton.One>
                  </Panel>
                </CTooltip.Content>
              )}

              <CButton.Border
                onClick={() => clickOpenTip("MANAGER")}
              >
                담당자▸{" "}
                {filterManager === null
                  ? "전체"
                  : managerList?.find(
                      (manager) =>
                        manager.id === filterManager.id,
                    )?.name}
              </CButton.Border>
              {isShowManagerTip && (
                <CTooltip.Content>
                  <Panel $gap={SPACING.L}>
                    <SubTitle>검색필터 | 담당자</SubTitle>
                    <Grid>
                      <CButton.Toggle
                        $selected={filterManager === null}
                        onClick={() =>
                          clickFilterManager(null)
                        }
                      >
                        전체
                      </CButton.Toggle>
                      {managerList?.map(
                        (manager, index) => (
                          <CButton.Toggle
                            key={index}
                            $selected={
                              filterManager?.id ===
                              manager.id
                            }
                            onClick={() =>
                              clickFilterManager({
                                id: manager.id ?? "",
                                name: manager.name ?? "",
                              })
                            }
                          >
                            {manager.name}
                          </CButton.Toggle>
                        ),
                      )}
                    </Grid>
                    <CButton.One
                      $bgColor={COLOR.GREY}
                      $color={COLOR.WHITE}
                      onClick={clickCloseTip}
                    >
                      닫기
                    </CButton.One>
                  </Panel>
                </CTooltip.Content>
              )}

              {/* 회원권: 전체 | 정규 | 쿠폰 */}
              <CButton.Border
                onClick={() => clickOpenTip("TICKET")}
              >
                회원권▸{" "}
                {filterTicket === null
                  ? "전체"
                  : TICKET_TYPE_TEXT[filterTicket]}
              </CButton.Border>
              {isShowTicketTip && (
                <CTooltip.Content>
                  <Panel $gap={SPACING.L}>
                    <SubTitle>검색필터 | 회원권</SubTitle>
                    <Grid>
                      <CButton.Toggle
                        $selected={filterTicket === null}
                        onClick={() =>
                          clickFilterTicket(null)
                        }
                      >
                        전체
                      </CButton.Toggle>
                      {TICKET_TYPE_LIST.map(
                        (ticket, index) => (
                          <CButton.Toggle
                            key={index}
                            $selected={
                              filterTicket === ticket
                            }
                            onClick={() =>
                              clickFilterTicket(ticket)
                            }
                          >
                            dev
                          </CButton.Toggle>
                        ),
                      )}
                    </Grid>
                    <CButton.One
                      $bgColor={COLOR.GREY}
                      $color={COLOR.WHITE}
                      onClick={clickCloseTip}
                    >
                      닫기
                    </CButton.One>
                  </Panel>
                </CTooltip.Content>
              )}
            </FilterBar>
          </CTooltip.Position>
        </SearchBar>

        <ToolBar>
          <Text $align="left" $size={FONTSIZE.S}>
            검색 결과 {searchCount} 명
          </Text>
          <PageBar>
            {searchCount > 0 && (
              <>
                <CButton.Normal
                  onClick={clickPrev}
                  disabled={page === 1}
                >
                  ◀️이전
                </CButton.Normal>
                <Text $size={FONTSIZE.S}>
                  <InnerText>{page}</InnerText>/
                  <InnerText>
                    {Math.ceil(searchCount / 20)}
                  </InnerText>
                </Text>
                <CButton.Normal
                  onClick={clickNext}
                  disabled={
                    Math.ceil(searchCount / 20) === page ||
                    searchCount === 0
                  }
                >
                  다음▶️
                </CButton.Normal>
              </>
            )}
          </PageBar>
        </ToolBar>

        <Grid>
          <TableHeaderBar>
            <TableHeader
              label="이름"
              sortType={
                orderBy === "NAME" ? sortType : null
              }
              onClick={() => handleSort("NAME")}
              align="left"
              isShowMobile={true}
            />
            <TableHeader
              label="상태"
              disabled={true}
              isShowMobile={true}
            />
            <TableHeader
              label="회원권 / 출석요일"
              disabled={true}
              align="left"
              isShowMobile={true}
            />
            <TableHeader
              label="유효기간"
              sortType={
                orderBy === "EXPIRE" ? sortType : null
              }
              onClick={() => handleSort("EXPIRE")}
              align="left"
            />

            <TableHeader
              label="잔여회차"
              sortType={
                orderBy === "REMAIN_COUNT" ? sortType : null
              }
              onClick={() => handleSort("REMAIN_COUNT")}
            />
            <TableHeader label="담당자" disabled={true} />
          </TableHeaderBar>

          {sortedMemberList?.length ? (
            sortedMemberList.map((data, index) => (
              <Card data={data} key={index} />
            ))
          ) : (
            <CEmpty>⚠️ 등록된 회원이 없습니다.</CEmpty>
          )}
        </Grid>
      </Content>

      {isShowAddModal && (
        <AddModal
          onCancel={clickClose}
          onSubmit={onSubmit}
        />
      )}

      {isShowAlert && (
        <ResultAlert
          title="신규 회원 등록"
          onClick={() => {
            setIsShowAlert(false);
            setAlertMessage("");
          }}
          children={
            <Grid>
              <Text>{alertMessage}</Text>
            </Grid>
          }
        />
      )}
    </Container>
  );
}

export default MemberIndex;
