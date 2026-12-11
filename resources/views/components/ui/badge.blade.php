@props(['variant' => 'neutral'])

@php
    $variantClass = match ($variant) {
        'success' => 'ui-badge--success',
        'warning' => 'ui-badge--warning',
        'danger' => 'ui-badge--danger',
        'info' => 'ui-badge--info',
        default => 'ui-badge--neutral',
    };
@endphp

<span {{ $attributes->class(['ui-badge', $variantClass]) }}>{{ $slot }}</span>
