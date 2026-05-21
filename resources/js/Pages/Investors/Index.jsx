import { InfiniteScroll } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';

export default function Index({ investors }) {
    return (
        <AppLayout title="Investors">
            <div className="space-y-4">
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                    Scroll down to load more investors. Page 2+ requests are delayed by 3 seconds
                    so you can navigate away while a fetch is in-flight.
                </div>

                <InfiniteScroll
                    data="investors"
                    buffer={200}
                    loading={({ loadingNext }) =>
                        loadingNext ? (
                            <p className="py-4 text-center text-sm font-medium text-blue-600">
                                Loading more investors… (3s delay — navigate to Home now)
                            </p>
                        ) : null
                    }
                >
                    <ul className="space-y-3">
                        {investors.data.map((investor) => (
                            <li
                                key={investor.id}
                                className="rounded-lg border border-gray-200 bg-white p-5"
                            >
                                <p className="font-medium">{investor.name}</p>
                                <p className="text-sm text-gray-600">{investor.company}</p>
                            </li>
                        ))}
                    </ul>
                </InfiniteScroll>
            </div>
        </AppLayout>
    );
}
