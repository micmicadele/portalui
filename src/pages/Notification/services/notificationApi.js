import { instance } from "../../../lib/axios";

export async function getWfhApproval(id) {
  const { data } = await instance.get(`/api/wfhApproval/${id}`);
  return data;
}

export async function addWfhApproval(post) {
  const { data } = await instance.post(`/api/postWfhApproval`, post);
  return data;
}

export async function getOtApproval(id) {
  const { data } = await instance.get(`/api/otApproval/${id}`);
  return data;
}

export async function addOtApproval(post) {
  const { data } = await instance.post(`/api/postOtApproval`, post);
  return data;
}

export async function getUtApproval(id) {
  const { data } = await instance.get(`/api/utApproval/${id}`);
  return data;
}

export async function addUtApproval(post) {
  const { data } = await instance.post(`/api/postUtApproval`, post);
  return data;
}

export async function getOblApproval(id) {
  const { data } = await instance.get(`/api/oblApproval/${id}`);
  return data;
}

export async function addOblApproval(post) {
  const { data } = await instance.post(`/api/postOblApproval`, post);
  return data;
}

export async function getObApproval(id) {
  const { data } = await instance.get(`/api/obApproval/${id}`);
  return data;
}

export async function addObApproval(post) {
  const { data } = await instance.post(`/api/postObApproval`, post);
  return data;
}

export async function getLeaveApproval(id) {
  const { data } = await instance.get(`/api/leaveApproval/${id}`);
  return data;
}

export async function addLeaveApproval(post) {
  const { data } = await instance.post(`/api/postLeaveApproval`, post);
  return data;
}

export async function getApprovalNotification(id) {
  return await instance.get(`/api/notification/approval/${id}`);
}

export async function getNotification(id) {
  return await instance.get(`/api/notification/all/${id}`);
}

export async function getHelpdeskNotification(id) {
  return await instance.get(`/api/notification/helpdesk/${id}`);
}

const notificationApi = {
  getWfhApproval,
  addWfhApproval,
  getOtApproval,
  addOtApproval,
  getUtApproval,
  addUtApproval,
  getOblApproval,
  addOblApproval,
  getObApproval,
  addObApproval,
  getLeaveApproval,
  addLeaveApproval,
  getApprovalNotification,
  getNotification,
  getHelpdeskNotification,
};

export default notificationApi;
