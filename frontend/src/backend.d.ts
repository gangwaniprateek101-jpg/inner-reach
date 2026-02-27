import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PoemQuery {
    theme?: string;
    poetName?: string;
    searchText: string;
    isIndian?: boolean;
}
export type Time = bigint;
export interface Segment {
    segmentId: bigint;
    order: bigint;
    text: string;
    pageNumber: bigint;
    bookId: bigint;
}
export interface PoemResponse {
    theme: string;
    title: string;
    content: string;
    poetName: string;
}
export interface Feedback {
    userId: bigint;
    comment: string;
    timestamp: Time;
    rating: bigint;
}
export interface Book {
    title: string;
    description: string;
    bookId: bigint;
    publicationDate: Time;
    authorIds: Array<bigint>;
}
export interface Author {
    bio: string;
    authorId: bigint;
    name: string;
}
export interface Poem {
    theme: string;
    title: string;
    content: string;
    authorId: bigint;
    published: boolean;
    poemType: string;
    poetName: string;
    componentId: bigint;
    isIndian: boolean;
    poemId: bigint;
}
export interface UserProfile {
    bio: string;
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAuthor(name: string, bio: string): Promise<bigint>;
    addBook(title: string, description: string, authorIds: Array<bigint>, publicationDate: Time): Promise<bigint>;
    addFeedback(userId: bigint, comment: string, rating: bigint): Promise<void>;
    addPoem(title: string, content: string, authorId: bigint, published: boolean, componentId: bigint, theme: string, poemType: string, poetName: string, isIndian: boolean): Promise<bigint>;
    addSegment(bookId: bigint, text: string, pageNumber: bigint, order: bigint): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllAuthors(): Promise<Array<Author>>;
    getAllBooks(): Promise<Array<Book>>;
    getAllPoems(): Promise<Array<Poem>>;
    getAllSegments(): Promise<Array<Segment>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeedback(): Promise<Array<Feedback>>;
    getSegmentsByBook(bookId: bigint): Promise<Array<Segment>>;
    getSortedFeedback(): Promise<Array<Feedback>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    lotusReflections(poemQuery: PoemQuery): Promise<Array<PoemResponse>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateSegmentOrder(segmentId: bigint, newOrder: bigint): Promise<void>;
}
