import ScheduleLeave from "@assets/FAQs/ScheduleLeave/ScheduleLeave.png";
import Reschedule from "@assets/FAQs/ScheduleLeave/Reschedule.png";
import TableView from "@assets/FAQs/ScheduleLeave/TableView.png";
import UpdateTable from "@assets/FAQs/ScheduleLeave/UpdateTable.png";
import Eye from "@assets/FAQs/ScheduleLeave/Eye.png";

const FAQs = () => {
  return (
    <>
      <div className="p-4">
        {/* You can set a scheduled leave by submitting the form with your indicated dates. */}
        <div className="pt-4 items-center flex flex-col">
          <span>How do I schedule a leave?</span>
          <span className="font-semibold">
            - You can set a scheduled leave by submitting the form with your
            indicated dates.
          </span>
          <img src={ScheduleLeave} className="p-2 shadow-lg" />
        </div>

        {/* You can toggle the view modal by clicking the eye icon above. */}
        <div className="pt-4 items-center flex flex-col">
          <span className="font-semibold">How do I view my schedules?</span>
          <span>
            - You can toggle the view modal by clicking the eye icon above.
          </span>
          <img src={Eye} className="p-2 shadow-lg" />
          <img src={TableView} className="p-2 shadow-lg" />
        </div>

        {/* How do I delete my record if I accidentaly entered the wrong data? */}
        <div className="pt-4 items-center flex flex-col">
          <span className="font-semibold">
            How do I delete my record if I accidentaly entered the wrong data?
          </span>
          <span>
            - You can delete a record while it is not posted/finalized using the
            button in under the 'Actions' column.
          </span>
          <img src={TableView} className="p-2 shadow-lg" />
        </div>

        {/* How do I finalize my scheduled leave? */}
        <div className="pt-4 items-center flex flex-col">
          <span className="font-semibold">
            How do I finalize my scheduled leave?
          </span>
          <span className="inline">
            - You can finalize your scheduled leave by clicking on the finalize
            schedule button.{" "}
            <span className="text-red-500 font-semibold">
              Note that you will not be able to delete finalized dates.
            </span>
          </span>
          <img src={TableView} className="p-2 shadow-lg" />
          <img src={UpdateTable} className="p-2 shadow-lg" />
        </div>

        {/* What if i want to update my schedule? */}
        <div className="pt-4 items-center flex flex-col">
          <span className="font-semibold">
            What if i want to update my schedule?
          </span>
          <span>
            - You can edit finalized schedules by clicking on the re-schedule
            button.
          </span>
          <span>
            - A modal will pop-up which shows the details of the selected
            schedule.
          </span>
          <img src={UpdateTable} className="p-2 shadow-lg" />
          <img src={Reschedule} className="p-2 shadow-lg" />
        </div>
      </div>
    </>
  );
};

export default FAQs;
