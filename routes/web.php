<?php

use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
});

Route::get('/investors', function (Request $request) {
    if ($request->header('X-Inertia-Infinite-Scroll-Merge-Intent')) {
        sleep(3);
    }

    $allInvestors = Collection::range(1, 100)->map(fn (int $id) => [
        'id' => $id,
        'name' => "Investor {$id}",
        'company' => "Company {$id}",
    ]);

    $page = max(1, (int) $request->input('page', 1));
    $perPage = 8;

    $paginator = new LengthAwarePaginator(
        $allInvestors->forPage($page, $perPage)->values(),
        $allInvestors->count(),
        $perPage,
        $page,
        ['path' => $request->url(), 'pageName' => 'page'],
    );

    return Inertia::render('Investors/Index', [
        'investors' => Inertia::scroll($paginator),
    ]);
});
