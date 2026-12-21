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
      link: "http://10.128.0.177:9000/human-resource/#/login/" + userID,
      desc: "Human Resources Information System",
      logo: peoplehub,
    },
    {
      id: 2,
      name: "PayWise",
      link: "http://10.128.0.177:9000/payroll/#/login/" + userID,
      desc: "Payroll",
      logo: paywise,
    },
    {
      id: 3,
      name: "Pillar",
      link: "http://" + window.location.host + "/admin/login/" + userID,
      desc: "Admin & Operations",
      logo: pillar,
    },
    {
      id: 4,
      name: "PeakTrack",
      link: "http://" + window.location.host + "/sales/marketing/user/" + userID,
      desc: "Sales & Agent Production Monitoring",
      logo: peaktrack,
    },
    {
      id: 5,
      name: "BuildTrack",
      link: "http://" + window.location.host + "/engineering/user/" + userID,
      desc: "Project Management System",
      logo: buildtrack,
    },
    {
      id: 6,
      name: "Flow",
      link: "http://10.128.0.177:9000/treasury/#/user/" + userID,
      desc: "Treasury Department",
      logo: flow,
    },
    {
      id: 7,
      name: "FinSight",
      link: "http://10.128.0.177:9000/finance/#/user/" + userID,
      desc: "Central Financial Reporting Portal",
      logo: finsight,
    },
    {
      id: 8,
      name: "LexCentral",
      link: "http://" + window.location.host + "/legal/user/" + userID,
      desc: "Central Legal Document Archiving & Transmittal",
      logo: lexcentral,
    },
    {
      id: 9,
      name: "Complisys",
      link: "http://" + window.location.host + "/budgetcompliance/user/" + userID,
      desc: "Compliance Management System",
      logo: complisys,
    },
  ];

  return (
    <>
      <ProgramList programs={programs.filter((p) => [1, 2, 6].includes(p.id))} desc="OFFICE SYSTEM" />
    </>
  );
};

export default List;

