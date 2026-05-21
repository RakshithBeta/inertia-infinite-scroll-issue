import AppLayout from '../Layouts/AppLayout';

export default function Home() {
    return (
        <AppLayout title="Home">
            <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-6">
                <p>
                    This page has no infinite scroll props. Use it as the navigation target when
                    reproducing issue{' '}
                    <a
                        href="https://github.com/inertiajs/inertia/issues/3104"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noreferrer"
                    >
                        #3104
                    </a>
                    .
                </p>
                <p className="text-sm text-gray-600">
                    Go to Investors, scroll to trigger a fetch, then click Home while the request is
                    still loading.
                </p>
            </div>
        </AppLayout>
    );
}
