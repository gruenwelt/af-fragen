<script lang="ts">
 import QuestionAudio from './QuestionAudio.svelte';
 import { splitPath } from "$lib/config/seoConfig";
 import { language, topics, translations } from '$lib/stores/language';
  $: lines = $translations[q.number];

  // Environment and routing imports
  import { browser } from '$app/env';
  import { page } from '$lib/routing';
  import { get } from 'svelte/store';
  import { onMount } from 'svelte';
  import 'katex/dist/katex.min.css';

  // Component props
  export let q: any; // Current question object
  export let base: string; // Base path for image resources
  export let isHighlighted: boolean = false; // Whether to visually highlight the question card
  export let shuffledAnswers: any[] = []; // Optional externally provided answer order
  export let selectedAnswerIndex: number | null = null; // Index of selected answer
  export let examMode = false;
  export let correctIndex: number | null = null; // Index of correct answer
  export let onSelect: (idx: number) => void = () => {}; // Answer selection handler

  // Determine if we are in "Üben" mode (shuffle answers) or "Fragen" mode (preserve order)
  const pathname = splitPath(get(page).url.pathname).route;
  const shuffleAnswers = !pathname.startsWith('/fragen');

  // Device size detection (desktop vs mobile)
  let isDesktop = true;
  if (browser) {
    isDesktop = window.innerWidth > 768;
  }

  // Generate default answers if none provided, with optional shuffling
  onMount(() => {
    if (!shuffledAnswers || shuffledAnswers.length === 0) {
      const answers = ['a', 'b', 'c', 'd'].map((key) => ({
        answer: key, html: q[`answer${key.toUpperCase()}Html`],
        picture: q[`picture_${key}`]
      }));
      shuffledAnswers = shuffleAnswers
        ? [...answers].sort(() => Math.random() - 0.5)
        : answers;
    }
  });

  // Helper to decode HTML entities for proper rendering of encoded tags and symbols
  function decodeHtmlEntities(str: string): string {
    if (!browser) return str;
    const div = document.createElement('div');
    div.innerHTML = str;
    return div.textContent || str;
  }

  function isLongAnswer(q: any): boolean {
    const threshold = isDesktop ? 60 : 12;
    const hasLongText = ['answer_a', 'answer_b', 'answer_c', 'answer_d'].some(
      (key) => (q[key]?.length || 0) > threshold
    );
    const hasImages = ['picture_a', 'picture_b', 'picture_c', 'picture_d'].some(
      (key) => !!q[key]
    );
    return hasLongText && !hasImages;
  }
</script>

<article lang="de"
  data-question-id={q.number}
  class={`bg-white shadow-md rounded-lg p-4 border ${
    isHighlighted && isDesktop ? 'border-[color:var(--color-theme-1)]' : 'border-gray-200'
  }`}
>
  {#if q.picture_question}
    <div class="mb-2"></div>
    <div class="flex justify-center mb-5">
      <img src={`${base}/svgs-2x/${q.picture_question}.svg`} alt="Bild zur Frage" class="w-auto h-auto mx-auto" />
    </div>
  {/if}

  {#if typeof q.questionHtml === 'string' && q.questionHtml.includes('katex')}
    <div class="text-center">
      {@html q.questionHtml}
    </div>
  {:else}
    <div class="text-center">{@html decodeHtmlEntities(q.questionHtml ?? '')}</div>
  {/if}

  {#if $language !== 'de' && lines?.[0]}<div lang={$language} dir={$language === 'ar' ? 'rtl' : 'ltr'} class="translation">{@html lines[0]}</div>{/if}
  {#if pathname === '/fragen'}
    {@const spoken = $language === 'en' ? 'en' : 'de'}
    {#key q.number + spoken}
      <QuestionAudio lang={spoken} id={q.number} />
    {/key}
  {/if}
  <div class="h-4"></div>

  <div class={
    $language !== 'de' || (q && isLongAnswer(q)) || (!isDesktop && shuffledAnswers.some(ans => ans.picture))
      ? "grid grid-cols-1 gap-3"
      : "grid grid-cols-2 gap-3"
  }>
    {#each shuffledAnswers as ans, idx}
      {@const answerIndex = ans.originalIndex ?? 'abcd'.indexOf(ans.answer)}
      {@const translated = answerIndex >= 0 ? lines?.[answerIndex + 1] : ''}
      <button
        type="button"
        class={[
          'answer-box',
          'answer-border',
          'answer-text',
          (!onSelect || (!examMode && selectedAnswerIndex !== null)) ? 'cursor-default' : 'cursor-pointer',
          examMode
            ? selectedAnswerIndex === idx ? 'exam-selected' : 'border-gray-200'
            : selectedAnswerIndex !== null
            ? selectedAnswerIndex === idx
              ? correctIndex !== null
                ? idx === correctIndex
                  ? 'bg-green-600'
                  : 'bg-theme-color'
                : 'bg-theme-color'
              : idx === correctIndex
              ? 'bg-green-600'
              : 'border-gray-200'
            : 'border-gray-200'
        ].join(' ')}
        disabled={!onSelect || (!examMode && selectedAnswerIndex !== null)}
        on:click={() => onSelect(idx)}
        aria-pressed={selectedAnswerIndex === idx}
      >
        {#if ans.picture}
          <img
            src={`${base}/svgs-2x/${ans.picture}.svg`}
            alt="Bild Antwort"
            class={`w-auto h-auto mx-auto ${
              selectedAnswerIndex !== null
                ? selectedAnswerIndex === idx
                  ? correctIndex !== null
                    ? idx === correctIndex
                      ? 'invert-[.9] hue-rotate-180'
                      : 'invert-[.9] hue-rotate-180'
                    : ''
                  : idx === correctIndex
                  ? 'invert-[.9] hue-rotate-180'
                  : ''
                : ''
            }`}
          />
        {:else if typeof ans.html === 'string' && ans.html.includes('katex')}
          <div class="text-center">
            {@html ans.html}
          </div>
        {:else}
          <div class="text-center">{@html decodeHtmlEntities(ans.html ?? '')}</div>
        {/if}
        {#if $language !== 'de' && translated}
          <div lang={$language} dir={$language === 'ar' ? 'rtl' : 'ltr'} class="translation">{@html translated}</div>
        {/if}
      </button>
    {/each}
  </div>

  <footer lang={$language} class="mt-4 text-[0.6rem] text-gray-500 italic text-center">
    {q.number} – {$topics[q.section1] ?? q.section1}; {$topics[q.section2] ?? q.section2}; {$topics[q.section3] ?? q.section3}
  </footer>
</article>

<style>
  .translation {font-size:0.88em;line-height:1.45;opacity:.82;margin-top:.32rem;text-align:center;overflow-wrap:anywhere}
  .answer-box {
    flex-direction:column;
    border-radius: 0.5rem;
    padding: 0.75rem;
    min-height: 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
  }

  .answer-border {
    border: 1px solid #d1d5db; /* Tailwind's border-gray-300 */
  }


  :global(.dark) .answer-border {
    border-color: #666;
  }


  :global(.dark) article.bg-white {
    background-color: #1e1e1e;
    border-color: #444;
    color: #eee;
  }

  :global(.dark) footer.text-gray-500 {
    color: #aaa;
  }

  .answer-box.exam-selected {
    border-color: var(--color-theme-2);
    box-shadow: inset 0 0 0 1px var(--color-theme-2);
    background-color: color-mix(in srgb, var(--color-theme-2) 14%, transparent);
  }

  /* Light mode styles */
  .answer-box.bg-green-600 {
    background-color: #16a34a;
    border-color: #16a34a;
    color: #fff;
  }

  .answer-box.bg-theme-color {
    background-color: var(--color-theme-1);
    border-color: var(--color-theme-1);
    color: #fff;
  }

  /* Dark mode transparency for selected answers */
  :global(.dark) .answer-box.bg-green-600 {
    background-color: rgba(22, 163, 74, 0.3);
    border-color: rgba(22, 163, 74, 0.3);
    color: #fff;
  }

  :global(.dark) .answer-box.bg-theme-color {
    background-color: rgba(255, 62, 0, 0.3);
    border-color: rgba(255, 62, 0, 0.3);
    color: #fff;
  }

  :global(.dark) .answer-box img,
  :global(.dark) article img {
    filter: invert(1) hue-rotate(180deg);
  }

  :global(html.dark) article.border-\[color\:var\(--color-theme-1\)\] {
    border-color: rgba(255, 62, 0, 0.5);
  }
</style>