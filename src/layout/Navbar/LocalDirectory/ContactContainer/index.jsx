import ContactList from "../ContactList";
const ContactContainer = ({ records }) => {
  return records.map((record, id) => {
    return (
      <div
        className="px-4 h-auto max-w-full bg-neutral-200 dark:bg-white border dark:border-gray-200 rounded-lg shadow"
        key={id}
      >
        <ContactList record={record} />
      </div>
    );
  });
};

export default ContactContainer;
