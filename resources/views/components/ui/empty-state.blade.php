@props(['title', 'description' => null])

<div {{ $attributes->class(['ui-empty-state']) }}>
    <div class="ui-empty-state__mark" aria-hidden="true">—</div>
    <h2>{{ $title }}</h2>
    @if ($description)
        <p>{{ $description }}</p>
    @endif
    {{ $slot }}
</div>
