import {
  createRecord,
  allRecords,
  CreateRecordDTO,
} from "../repositories/record.repository";

export const getRecords = async () => {
  return allRecords();
};

export const saveRecord = async (data: CreateRecordDTO) => {
  return createRecord(data);
};
