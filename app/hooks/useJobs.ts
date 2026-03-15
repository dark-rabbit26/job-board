"use client";

import { useEffect, useState, useRef } from "react";
import { fetchJobs, Job } from "@/app/lib/jobs";

export function useJobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const refresh = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();
        const signal = abortControllerRef.current.signal;

        setLoading(true);
        setError(null);

        fetchJobs(signal)
            .then((data) => {
                if (!signal.aborted) {
                    setJobs(data);
                }
            })
            .catch((err) => {
                if (err.name === "AbortError") return;
                setError(err.message ?? "Failed to load jobs.");
            }
            )
            .finally(() => {
                if (!signal.aborted) {
                    setLoading(false);
                }
            });
    };

    useEffect(() => {
        refresh();

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    return { jobs, loading, error, refresh };
}
