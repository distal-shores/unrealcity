---
layout: default
title: Unreal City 2027
description: Unreal City returns February 25–27, 2027. Tickets go on sale December 4.
homepage: true
---

<section class="home-hero" aria-labelledby="home-title">
    <div class="home-hero-inner">
        <div class="home-hero-copy">
            <h1 id="home-title">THREE <span class="home-hero-highlight">UNREAL</span> DAYS.<br>ONE <span class="home-hero-highlight">UNREAL</span> CITY.</h1>
            <p>Independent music, art, tattoos and community
            <br>Feb 25-27, 2027 in the heart of YVR.</p>
            <a class="home-hero-cta" href="{{ '/tickets/' | relative_url }}">Get Your Wristband <span aria-hidden="true">→</span></a>
        </div>

        <div class="home-poster-wrap">
            <img class="home-poster" src="{{ '/assets/img/posters/poster2027.jpg' | relative_url }}"
                 alt="Unreal City 2027 festival poster: February 25–27 at Russian Hall, with the 2027 lineup and early bird festival pass details."
                 width="495" height="738" fetchpriority="high">
        </div>
    </div>
</section>

<section class="home-lineup-section" aria-labelledby="home-lineup-title">
    <div class="home-lineup-intro">
        <h2 id="home-lineup-title">The Lineup</h2>
        <p>A powerful mix of independent music from Vancouver and beyond.</p>
        <a class="home-lineup-link" href="{{ '/lineup/' | relative_url }}">View the lineup <span aria-hidden="true">→</span></a>
    </div>

    <div class="home-band-grid" id="home-band-grid" aria-label="Featured bands">
        {% assign active_lineup = site.lineup | where_exp: "band", "band.disabled != true" %}
        {% for band in active_lineup limit:4 %}
            {% if band.img %}
                {% assign band_image_extension = band.img_ext | default: 'jpg' %}
                <a class="home-band-card" href="{{ band.url | relative_url }}">
                    <img src="{{ '/assets/img/band_photos/2027/' | append: band.img | append: '.' | append: band_image_extension | relative_url }}"
                         alt="{{ band.name | escape }}" loading="lazy">
                    <span class="home-band-tag">{{ band.name | escape }}</span>
                </a>
            {% endif %}
        {% endfor %}
    </div>

    <template id="home-band-pool">
        {% for band in active_lineup %}
            {% if band.img %}
                {% assign band_image_extension = band.img_ext | default: 'jpg' %}
                <a class="home-band-card" href="{{ band.url | relative_url }}">
                    <img data-src="{{ '/assets/img/band_photos/2027/' | append: band.img | append: '.' | append: band_image_extension | relative_url }}"
                         alt="{{ band.name | escape }}" loading="lazy">
                    <span class="home-band-tag">{{ band.name | escape }}</span>
                </a>
            {% endif %}
        {% endfor %}
    </template>

    <aside class="home-plan-card" aria-labelledby="home-plan-title">
        <div class="home-plan-copy">
            <h2 id="home-plan-title">Plan Your Festival</h2>
            <nav aria-label="Festival planning links">
                <a href="{{ '/schedule/' | relative_url }}">Schedule</a>
                <a href="{{ '/faq/' | relative_url }}">Venues</a>
                <a href="{{ '/equity-accessibility-policy/' | relative_url }}">Accessibility</a>
                <a href="{{ '/faq/' | relative_url }}">FAQ</a>
            </nav>
            <a class="home-plan-link" href="{{ '/about/' | relative_url }}">Get the info <span aria-hidden="true">→</span></a>
        </div>
        <img class="home-plan-image" src="{{ '/assets/img/science_world.png' | relative_url }}" alt="Science World in Vancouver">
    </aside>
</section>
