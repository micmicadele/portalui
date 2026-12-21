import { useNavigate } from "react-router-dom";

const Content = ({ data, isTable = false, openModal }) => {
  const { count, message, type } = data;
  const navigate = useNavigate();
  const userid = localStorage.getItem("empId");

  const handleRedirect = () => {
    if (type == "helpdesk") return navigate("/helpdesk");
    if (type.includes("Lvobotwfh") || type == "obarrival")
      return openModal(type);

    if (type == "orrequest" || type == "orcancel")
      window.open(
        "http://10.128.0.177:9000/treasury/#/branch-official-receipt/" + userid,
        "_blank",
      );

    if (type.includes("skip")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/tasks/skip-level-assessment/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }

    if (type.includes("9box")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/tasks/9-box-tool-evaluator/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }

    if (type.includes("schedlv")) {
      navigate("/application");
    }

    if (type.includes("applicant")) {
      const apptype = type.split("/");
      window.open(
        `http://10.128.0.177:9000/human-resource/#/tasks/applicant-monitoring/${apptype[1]}/edit/${apptype[2]}/${apptype[3]}`,
        "_blank",
      );
    }

    if (type == "coe") {
      window.open(`http://10.128.0.177:9000/human-resource/#/login/${userid}`, "_blank");
    }

    if (type == "empeval") {
      window.open(
        `http://10.128.0.177:9000/human-resource/#/tasks/evaluation-monitoring/page/${userid}`,
        "_blank",
      );
    }

    if (type == "crd_edit") {
      window.open(
        `http://10.128.0.177:9000/human-resource/#/others/crd-edit-approval/${userid}`,
        "_blank",
      );
    }
    if (type == "staffsched") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/others/staff-schedule-approval/12/" +
          userid,
        "_blank",
      );
    }
    if (type.includes("stafftosupeval")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/tasks/staff-to-supervisor-assessment/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }

    if (type == "calamityenrollment") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/others/calamity-enrollment-approval/19/" +
          userid,
        "_blank",
      );
    }

    if (type == "susentry") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/others/suspension-entry-approval/9/" +
          userid,
        "_blank",
      );
    }
    if (type.includes("trainingeval")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/tasks/training-and-evaluation-assessment/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }
    if (type.includes("event")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/tasks/event-evaluation-assessment/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }
    if (type.includes("entryinterview")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/employee/entry-interview/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }
    if (type.includes("exitinterview")) {
      const apptype = type.split("/");
      window.open(
        "http://10.128.0.177:9000/human-resource/#/employee/exit-interview/" +
          apptype[1] +
          "/" +
          apptype[2],
        "_blank",
      );
    }
    if (type == "refinalization") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/others/refinalization-request-approval/13/" +
          userid,
        "_blank",
      );
    }
    if (type == "leaverequest") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/others/leave-edit-requests-approval/17/" +
          userid,
        "_blank",
      );
    }
    if (type == "nonreportingemployee") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/others/non-reporting-employee-approval/17/" +
          userid,
        "_blank",
      );
    }
    if (type == "wair") {
      window.open(
        "http://10.128.0.177:9000/human-resource/#/reports/weekly-accomplishment-reports/" +
          userid,
        "_blank",
      );
    }
  };

  if (isTable) {
    return (
      <tr
        className="hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
        onClick={handleRedirect}
      >
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
          {count}
        </td>
        <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
          {message}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
          <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
            View →
          </button>
        </td>
      </tr>
    );
  }

  return (
    <div className="px-4 py-2">
      <div
        className="p-4 border cursor-pointer hover:scale-[1.02] duration-100 text-sm border-gray-300 rounded-lg font-extrabold"
        onClick={handleRedirect}
      >
        <p>{count + " " + message}</p>
      </div>
    </div>
  );
};

export default Content;
