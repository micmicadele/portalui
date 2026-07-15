import HomeTour from "@components/HomeTour";
export const getStep = (close) => {
  const handleCloseTour = () => {
    close();
  };
  const helpdeskSlice = [
    {
      selector: '[data-tut="filter"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This filters the content of concerns by its status. The default status
          is for pending concerns.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="concern-data"]',
      content: (
        <HomeTour handleCloseTour={handleCloseTour}>
          This part shows the concern, the encoder's name, encoder's branch and
          the date of when the concern was posted. By clicking this part will
          pop the thread for this concern.
        </HomeTour>
      ),
    },
    {
      selector: '[data-tut="concern-buttons"]',
      content: (
        <HomeTour lastpage="true">
          This are the action buttons for the current concern. The buttons will
          change depending on the status of the concern.
        </HomeTour>
      ),
    },
  ];

  return { helpdeskSlice };
};
