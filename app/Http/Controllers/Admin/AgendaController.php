<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Agenda;

class AgendaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = trim((string) $request->input('search', ''));
        $agendas = Agenda::withActiveRegistrationCount()
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('location', 'like', "%{$search}%");
                });
            })
            ->latest('event_date')
            ->paginate(10)
            ->withQueryString();

        return \Inertia\Inertia::render('Admin/Agendas/Index', [
            'agendas' => $agendas,
            'filters' => ['search' => $search],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return \Inertia\Inertia::render('Admin/Agendas/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|in:nasional,organisasi,keagamaan,khusus',
            'event_date' => 'required|date',
            'event_time' => 'nullable',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'is_registration_open' => 'boolean',
            'max_participants' => 'nullable|integer|min:1',
            'registration_fee' => 'nullable|string',
            'payment_account' => 'nullable|string|max:255',
            'form_schema' => 'nullable|array',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = \App\Services\FileStorageService::upload($request->file('image'), 'pamflet');
        }

        Agenda::create($validated);

        return redirect()->route('admin.agendas.index')
            ->with('success', 'Agenda berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Agenda $agenda)
    {
        return \Inertia\Inertia::render('Admin/Agendas/Edit', compact('agenda'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Agenda $agenda)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|in:nasional,organisasi,keagamaan,khusus',
            'event_date' => 'required|date',
            'event_time' => 'nullable',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'is_registration_open' => 'boolean',
            'max_participants' => 'nullable|integer|min:1',
            'registration_fee' => 'nullable|string',
            'payment_account' => 'nullable|string|max:255',
            'form_schema' => 'nullable|array',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
            'remove_image' => 'nullable',
        ]);

        if ($request->boolean('remove_image') || $request->remove_image === 'true' || $request->remove_image === '1') {
            \App\Services\FileStorageService::delete($agenda->image);
            $validated['image'] = null;
        } elseif ($request->hasFile('image')) {
            \App\Services\FileStorageService::delete($agenda->image);
            $validated['image'] = \App\Services\FileStorageService::upload($request->file('image'), 'pamflet');
        } else {
            unset($validated['image']);
        }

        $agenda->update($validated);

        return redirect()->route('admin.agendas.index')
            ->with('success', 'Agenda berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Agenda $agenda)
    {
        \App\Services\FileStorageService::delete($agenda->image);

        $agenda->delete();

        return redirect()->route('admin.agendas.index')
            ->with('success', 'Agenda berhasil dihapus.');
    }


}
