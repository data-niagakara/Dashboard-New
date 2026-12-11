@props(['variant' => 'primary', 'type' => 'button'])

@php
    $variantClass = match ($variant) {
        'secondary' => 'ui-button--secondary',
        'quiet' => 'ui-button--quiet',
        'danger' => 'ui-button--danger',
        default => 'ui-button--primary',
    };
@endphp

<button type="{{ $type }}" {{ $attributes->class(['ui-button', $variantClass]) }}>{{ $slot }}</button>
