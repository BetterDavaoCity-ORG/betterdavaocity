import { CircleAlert } from 'lucide-react';

/**
 * An error message box: the same look as kapwa's Banner with type="error"
 * and an icon, without the 9KB gzipped (its own tailwind-merge and JSX
 * runtime) that importing kapwa's Banner added to the pages using it.
 */
export default function ErrorBanner({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div
      role="alert"
      className="flex items-start rounded-lg border border-red-200 bg-red-50 p-4"
    >
      <CircleAlert
        className="mt-1 mr-3 h-6 w-6 shrink-0 text-red-600"
        aria-hidden="true"
      />
      <div className="flex-1">
        <h3 className="text-xl font-semibold text-red-800">{title}</h3>
        <p className="text-sm text-red-700">{description}</p>
      </div>
    </div>
  );
}
