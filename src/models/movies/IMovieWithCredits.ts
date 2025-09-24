import {ICastMember} from "@/models/cast/ICastMember";

export interface IMovieWithCredits {
    id: number;
    title: string;
    credits?: { cast: ICastMember[] };
}

