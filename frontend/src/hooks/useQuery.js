import { useLocation } from "react-router-dom";
import { useMemo, useNemo } from "react";

export function useQuery() {
    const { search } = useLocation()

    return useMemo(() => new URLSearchParams(search), [search]);
}