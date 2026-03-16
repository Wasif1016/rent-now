"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CustomerPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/customer/bookings");
    }, [router]);

    return (
        <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-lime/30 border-t-lime rounded-full animate-spin" />
        </div>
    );
}
