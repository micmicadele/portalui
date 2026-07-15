import { lists } from "../constants/records";
const ContactList = ({ record }) => {
  return (
    <>
      <div className="p-2 ">
        <div className="flex flex-col justify-center">
          <div className="text-black font-bold">{record.title}</div>
          {Object.entries(lists[record.field]).map(([key, value]) => {
            return (
              <div className="text-black flex gap-4 my-1" key={key}>
                <div className="min-w-11 shrink-0 rounded-lg bg-black text-white px-2 py-1 flex items-center font-bold">
                  {key}
                </div>
                <div className="flex flex-1 break-words items-center">
                  {value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ContactList;
