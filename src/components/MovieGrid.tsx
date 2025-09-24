import Link from "next/link";
import Image from "next/image";
import styles from "@/css_modules/components_css_modules/MovieGrid.module.css";
import type { ITmdbMovie } from "@/models/user/ITmdbMovie";

export default function MovieGrid({ title, items }: { title: string; items: ITmdbMovie[] }) {
    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{title}</h2>

            {items?.length ? (
                <div className={styles.grid}>
                    {items.map((m) => (
                        <Link
                            href={`/movies/${m.id}`}
                            key={m.id}
                            className={styles.card}
                        >
                            <div className={styles.posterWrap}>
                                {m.poster_path ? (
                                    <Image
                                        src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                                        alt={m.title}
                                        width={200}
                                        height={300}
                                        className={styles.poster}
                                        style={{ objectFit: "cover" }}
                                    />
                                ) : (
                                    <div className={styles.posterStub}>No poster</div>
                                )}
                            </div>
                            <div className={styles.cardBody}>
                                <h3 className={styles.cardTitle}>{m.title}</h3>
                                <p className={styles.meta}>
                                    {m.release_date ? `Release: ${m.release_date}` : "—"} ·{" "}
                                    <span className={styles.rating}>
                    <span className={styles.star}>★</span>
                    <span className={styles.score}>
                      {m.vote_average?.toFixed?.(1) ?? "—"}
                    </span>
                  </span>
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className={styles.empty}>No items yet.</p>
            )}
        </section>
    );
}
