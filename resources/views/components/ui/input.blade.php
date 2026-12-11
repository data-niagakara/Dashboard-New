@props(['label' => null, 'error' => null])

<div class="ui-field">
    @if ($label)
        <label for="{{ $attributes->get('id') }}">{{ $label }}</label>
    @endif
    <input {{ $attributes->class(['ui-input', $error ? 'ui-input--invalid' : null]) }}>
    @if ($error)
        <p class="ui-field-error">{{ $error }}</p>
    @endif
</div>
