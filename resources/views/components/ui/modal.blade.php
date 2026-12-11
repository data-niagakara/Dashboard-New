<div {{ $attributes->merge(['role' => 'dialog', 'aria-modal' => 'true'])->class(['ui-modal']) }}>{{ $slot }}</div>
