<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HeroSlide;
use App\Services\FileStorageService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class HeroSlideController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'images' => 'required|array|min:1|max:10',
            'images.*' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        $nextOrder = (int) (HeroSlide::max('order') ?? 0);

        foreach ($request->file('images') as $file) {
            $nextOrder++;
            $path = FileStorageService::upload($file, 'hero-slides');

            HeroSlide::create([
                'image' => $path,
                'order' => $nextOrder,
                'is_active' => true,
            ]);
        }

        Cache::forget('welcome_hero_slides');

        return back()->with('success', 'Gambar slide hero berhasil ditambahkan.');
    }

    public function reorder(Request $request)
    {
        $validated = $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'integer|exists:hero_slides,id',
        ]);

        foreach (array_values($validated['ids']) as $index => $id) {
            HeroSlide::whereKey($id)->update(['order' => $index + 1]);
        }

        Cache::forget('welcome_hero_slides');

        return back()->with('success', 'Urutan slide hero berhasil diperbarui.');
    }

    public function toggle(Request $request, HeroSlide $heroSlide)
    {
        $heroSlide->update([
            'is_active' => $request->boolean('is_active'),
        ]);

        Cache::forget('welcome_hero_slides');

        return back()->with('success', 'Status slide hero berhasil diperbarui.');
    }

    public function destroy(HeroSlide $heroSlide)
    {
        FileStorageService::delete($heroSlide->image);
        $heroSlide->delete();

        Cache::forget('welcome_hero_slides');

        return back()->with('success', 'Slide hero berhasil dihapus.');
    }
}
