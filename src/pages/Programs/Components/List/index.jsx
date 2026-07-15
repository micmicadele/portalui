import React from "react";

import peoplehub from "@assets/programs/new-logos/peoplehub.jpg";
import pillar from "@assets/programs/new-logos/pillar.jpg";
import flow from "@assets/programs/new-logos/flow.jpg";
import paywise from "@assets/programs/new-logos/paywise.jpg";
import peaktrack from "@assets/programs/new-logos/peaktrack.jpg";
import buildtrack from "@assets/programs/new-logos/buildtrack.jpg";
import finsight from "@assets/programs/new-logos/finsight.jpg";
import lexcentral from "@assets/programs/new-logos/lexcentral.jpg";
import complisys from "@assets/programs/new-logos/complisys.jpg";

import ProgramList from "./ProgramList";

const List = () => {
  const userID = localStorage.getItem("empId");

  const programs = [
    {
      id: 1,
      name: "PeopleHub",
      link: "http://localhost/human-resource/login/" + userID,
      desc: "Human Resources Information System",
      logo: peoplehub,
    },
    {
      id: 2,
      name: "PayWise",
      link: "http://localhost/payroll/login/" + userID,
      desc: "Payroll",
      logo: paywise,
    },
    {
      id: 3,
      name: "Pillar",
      link: "http://localhost/admin/login/" + userID,
      desc: "Admin & Operations",
      logo: pillar,
    },
    {
      id: 4,
      name: "PeakTrack",
      link: "http://localhost/sales/marketing/user/" + userID,
      desc: "Sales & Agent Production Monitoring",
      logo: peaktrack,
    },
    {
      id: 5,
      name: "BuildTrack",
      link: "http://localhost/engineering/user/" + userID,
      desc: "Project Management System",
      logo: buildtrack,
    },
    {
      id: 6,
      name: "Flow",
      link: "http://localhost/treasury/user/" + userID,
      desc: "Treasury Department",
      logo: flow,
    },
    {
      id: 7,
      name: "FinSight",
      link: "http://localhost/finance/user/" + userID,
      desc: "Central Financial Reporting Portal",
      logo: finsight,
    },
    {
      id: 8,
      name: "LexCentral",
      link: "http://localhost/legal/user/" + userID,
      desc: "Central Legal Document Archiving & Transmittal",
      logo: lexcentral,
    },
    {
      id: 9,
      name: "Complisys",
      link: "http://localhost/budgetcompliance/user/" + userID,
      desc: "Compliance Management System",
      logo: complisys,
    },
  ];

  return (
    <>
      <ProgramList programs={programs} desc="OFFICE SYSTEM" />
    </>
  );
};

export default List;
