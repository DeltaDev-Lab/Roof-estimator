<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $orders = Order::latest()->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([

            'order_type' => 'nullable',

            'report_type' => 'nullable',

            'roof_size' => 'nullable',

            'roof_pitch' => 'nullable',

            'delivery_speed' => 'nullable',

            'coordinates' => 'nullable|string',

            'output_formats' => 'nullable|array',

            'address' => 'nullable',

            'name' => 'nullable',

            'email' => 'nullable|email',

            'project_notes' => 'nullable',

            'gutter' => 'boolean',

            'soffit_fascia' => 'boolean',

            'selected_products' => 'nullable|string',

            'structures' => 'nullable|array',
            'files' => 'nullable|array',
            'files.*' => 'file|mimes:jpg,jpeg,png,pdf|max:10240',
        ]);

        $filePaths = [];

        if ($request->hasFile('files')) {

            foreach ($request->file('files') as $file) {

                $path = $file->store('orders', 'public');

                $filePaths[] = $path;
            }
        }

        $data['files'] = $filePaths;

        $data['selected_products'] =
            json_decode(
                $request->selected_products,
                true
            );

        Order::create($data);

        return response()->json([
            'message' => 'Order created successfully'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Order $order)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Order $order)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Order $order)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order $order)
    {
        //
    }
}
