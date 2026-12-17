import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import Concerns from "@components/Concerns";
import useDarkMode from "@hooks/useDarkMode";
import { column } from "../constants/column";
import {
  usePostSingleConcernMutation,
  usePostConcernConvoMutation,
} from "@pages/HelpDesk/services/helpdeskSlice";
import useToggle from "@hooks/useToggle";
import moment from "moment/moment";
import { useSelector } from "react-redux";

const HelpdeskTable = ({ status, row, filterText, handleAction }) => {
  const [open, setOpen] = useToggle(false);
  const [rows, setRows] = useState([]);
  const [filterRow, setFilterRow] = useState([]);
  const [uid, setUid] = useState("");
  const [pending, setPending] = useState(true);
  const { isDarkMode } = useDarkMode();
  const { user } = useSelector((state) => state.user);

  const userid = localStorage.getItem("empId");

  const [singleConcern, { data: concern, isLoading: loadingConcern }] =
    usePostSingleConcernMutation();
  const [concernConvo, { data: convo, isLoading: loadingConvo }] =
    usePostConcernConvoMutation();

  const handleModal = (data) => {
    setUid(data?.uid);
    const formData = new FormData();
    formData.append("uid", data?.uid);
    setOpen(true);
    singleConcern(formData);
    concernConvo(formData);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setRows(Array.isArray(row) ? row : []);
      setPending(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [row]);

  useEffect(() => {
    const searchRow = rows.filter((obj) =>
      Object.values(obj).some((value) => String(value).includes(filterText)),
    );
    if (status == "all")
      setFilterRow(
        searchRow.filter(
          (obj) =>
            obj.encoded_by != user?.EmpID &&
            obj.Division == user.Division?.trim() &&
            obj.posted < 4,
        ),
      );
    else if (status == "pending")
      setFilterRow(searchRow.filter((obj) => obj.posted == 0));
    else if (status == "viewed")
      setFilterRow(
        searchRow.filter(
          (obj) => obj.posted == 1 && obj.recommendation != userid,
        ),
      );
    else if (status == "progress")
      setFilterRow(
        searchRow.filter(
          (obj) => obj.posted == 2 && obj.recommendation != userid,
        ),
      );
    else if (status == "checking")
      setFilterRow(
        searchRow.filter(
          (obj) => obj.posted == 3 && obj.recommendation != userid,
        ),
      );
    else if (status == "done")
      setFilterRow(
        searchRow.filter(
          (obj) =>
            obj.posted == 4 &&
            obj.recommendation != userid &&
            moment(obj.evaluated_date).isSame(moment(), "day"),
        ),
      );
    else if (status === "recommendations")
      setFilterRow(
        searchRow.filter(
          (obj) => obj.posted < 4 && obj.recommendation == userid,
        ),
      );
    else if (status === "myconcerns")
      setFilterRow(searchRow.filter((obj) => obj.encoded_id == userid));
  }, [status, rows, filterText]);

  if (!pending)
    return (
      <>
        <div className="relative overflow-x-auto sm:rounded-lg p-2">
          <DataTable
            columns={column(status, handleAction)}
            data={filterRow}
            onRowClicked={handleModal}
            progressPending={pending}
            pagination
            pointerOnHover
            highlightOnHover
            striped
            theme={isDarkMode ? "dark" : "default"}
            paginationPerPage={5}
            paginationRowsPerPageOptions={[5, 10, 20]}
          />
        </div>

        <Concerns
          uid={uid}
          open={open}
          setOpen={setOpen}
          concern={concern}
          loadingConcern={loadingConcern}
          convo={convo}
          loadingConvo={loadingConvo}
        />
      </>
    );
};

export default HelpdeskTable;
