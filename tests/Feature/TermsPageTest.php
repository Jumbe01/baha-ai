<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TermsPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_terms_and_privacy_page_is_public(): void
    {
        $this->get(route('terms'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Legal/Terms'));
    }
}
