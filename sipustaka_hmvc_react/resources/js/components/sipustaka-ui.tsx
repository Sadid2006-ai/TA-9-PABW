import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

export const inputClass =
    'w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring';
export const btnPrimary =
    'inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50';
export const btnOutline =
    'inline-flex items-center rounded-md border border-input px-3 py-2 text-sm font-medium hover:bg-accent';
export const btnDanger =
    'inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50';

export function FieldError({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="mt-1 text-sm text-red-600">{message}</p>;
}

export function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium">{label}</label>
            {children}
            <FieldError message={error} />
        </div>
    );
}

export function Alert({ type, text }: { type: 'success' | 'error'; text: string }) {
    const color =
        type === 'success'
            ? 'border-green-300 bg-green-50 text-green-800'
            : 'border-red-300 bg-red-50 text-red-800';
    return <div className={`rounded-md border px-4 py-3 text-sm ${color}`}>{text}</div>;
}

export function FlashMessage() {
    const props = usePage().props as unknown as {
        flash?: { success?: string | null; error?: string | null };
    };
    return (
        <>
            {props.flash?.success && <Alert type="success" text={props.flash.success} />}
            {props.flash?.error && <Alert type="error" text={props.flash.error} />}
        </>
    );
}