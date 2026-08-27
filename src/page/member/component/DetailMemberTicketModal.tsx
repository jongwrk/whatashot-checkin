function DetailMemberTicketModal({
  data,
  onCancel,
  onSave,
}: {
  data?: {};
  onCancel: () => void;
  onSave: (data: {
    tid: string;
    mid: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    startDate: Date;
    endDate: Date;
    expire: number;
  }) => void;
}) {
  return <div>DetailMemberTicketModal</div>;
}

export default DetailMemberTicketModal;
