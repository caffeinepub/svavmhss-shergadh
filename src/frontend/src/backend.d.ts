import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Notice {
    title: string;
    content: string;
    date: Timestamp;
    category: string;
}
export type Timestamp = bigint;
export interface SchoolInfo {
    principal: string;
    contact: string;
    established: bigint;
    address: string;
}
export interface Teacher {
    subject: string;
    name: string;
    designation: string;
    qualification: string;
}
export interface ContactMessage {
    name: string;
    email: string;
    message: string;
    timestamp: Timestamp;
}
export interface backendInterface {
    addNotice(title: string, content: string, category: string): Promise<bigint>;
    addTeacher(teacher: Teacher): Promise<bigint>;
    clearContactMessages(): Promise<void>;
    deleteContactMessage(timestamp: Timestamp): Promise<void>;
    deleteNotice(id: bigint): Promise<void>;
    deleteTeacher(id: bigint): Promise<void>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllNotices(): Promise<Array<Notice>>;
    getAllTeachers(): Promise<Array<Teacher>>;
    getSchoolInfo(): Promise<SchoolInfo>;
    submitContactMessage(name: string, email: string, message: string): Promise<void>;
    updateSchoolInfo(newInfo: SchoolInfo): Promise<void>;
}
