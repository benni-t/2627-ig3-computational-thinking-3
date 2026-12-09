<script setup>
// T6, nach Aufgabe 2: Ein Ort ist ausgewählt, auf der Karte und in der Liste.
// ref und computed importiert Nuxt automatisch. Eure eigenen Module importiert ihr selbst.
import { lonZuX, latZuY, zoomeAusschnitt } from "./lib/projektion.js";
import { orteImUmkreis, nachEntfernung } from "./lib/entfernung.js";
import orte from "./orte.json";

const AUSSCHNITT = { west: -180, ost: 180, nord: 90, sued: -90 };
const ZOOMPUNKT = { lat: 48.8, lon: 9.79 }; // Schwäbisch Gmünd

// Zustand: was die Slider einstellen.
const breite = ref(720);
const zoom = ref(0);
const radius = ref(20000);
// Der Name des ausgewählten Orts. null: Es ist keiner ausgewählt.
const ausgewaehlt = ref(null);

// Abgeleitet: wird aus dem Zustand berechnet, nicht gespeichert.
const hoehe = computed(() => breite.value / 2);
const ausschnitt = computed(() =>
  zoomeAusschnitt(AUSSCHNITT, ZOOMPUNKT, 2 ** zoom.value)
);
const imUmkreis = computed(() => orteImUmkreis(orte, ZOOMPUNKT, radius.value));
const orteNachEntfernung = computed(() =>
  nachEntfernung(imUmkreis.value, ZOOMPUNKT)
);

// Jeder Ort bekommt seine Bildpunkte. map wie in T5: neue Liste, orte bleibt.
const punkte = computed(() =>
  imUmkreis.value.map((ort) => ({
    ...ort,
    x: lonZuX(ort.lon, breite.value, ausschnitt.value),
    y: latZuY(ort.lat, hoehe.value, ausschnitt.value),
  }))
);
</script>

<template>
  <div>
    <h1>Kartenwerkzeug</h1>

    <label>
      Breite
      <input type="range" min="200" max="1400" v-model.number="breite" />
    </label>

    <label>
      Zoom
      <input type="range" min="0" max="7" step="0.01" v-model.number="zoom" />
    </label>

    <label>
      Umkreis
      <input
        type="range"
        min="0"
        max="20000"
        step="1"
        v-model.number="radius"
      />
      {{ radius }} km
    </label>

    <div>
      <svg xmlns="http://www.w3.org/2000/svg" :width="breite" :height="hoehe">
        <rect :width="breite" :height="hoehe" fill="#f4f1ea" stroke="#222" />
        <g
          v-for="punkt in punkte"
          :key="punkt.id"
          style="cursor: pointer"
          @click="ausgewaehlt = punkt.name"
        >
          <circle
            :cx="punkt.x"
            :cy="punkt.y"
            :r="punkt.name === ausgewaehlt ? 7 : 4"
            :fill="punkt.farbe"
          />
          <text
            :x="punkt.x + 10"
            :y="punkt.y + 4"
            font-family="sans-serif"
            font-size="11"
            :font-weight="punkt.name === ausgewaehlt ? 'bold' : 'normal'"
          >
            {{ punkt.name }}
          </text>
        </g>
      </svg>
    </div>

    <ol>
      <li
        v-for="ort in orteNachEntfernung"
        :key="ort.id"
        :style="{
          fontWeight: ort.name === ausgewaehlt ? 'bold' : 'normal',
          cursor: 'pointer',
        }"
        @click="ausgewaehlt = ort.name"
      >
        {{ ort.name }} – {{ Math.round(ort.km) }} km
      </li>
    </ol>
  </div>
</template>
