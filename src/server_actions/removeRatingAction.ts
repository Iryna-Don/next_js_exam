'use server';

import {cookies} from "next/headers";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {deleteMovieRating} from "@/services/tmdb.service";
import {getActiveIdentity} from "@/services/identity";

export async function removeRatingAction(formData: FormData) {
    const id = Number(formData.get("movieId"));
    if (!id) return;

    const me = await getActiveIdentity();

    try {
        if (me.kind === "user") {
            await deleteMovieRating(id, {user: me.sessionId});
        }
    } catch (e) {
        console.error("Failed to delete rating", e);
    }

    const c = await cookies();
    c.delete(`movie_rating_user_${id}`);
    c.delete(`movie_rating_guest_${id}`);

    const path = `/movies/${id}`;
    revalidatePath(path);
    redirect(path);
}
