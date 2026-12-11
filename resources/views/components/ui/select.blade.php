@props(['label' => null, 'error' => null])

<div class="ui-field">
    @if ($label)
        <label for="{{ $attributes->get('id') }}">{{ $label }}</label>
    @endif
    <select {{ $attributes->class(['ui-select', $error ? 'ui-select--invalid' : null]) }}>{{ $slot }}</select>
    @if ($error)
        <p class="ui-field-error">{{ $error }}</p>
    @endif
</div>
