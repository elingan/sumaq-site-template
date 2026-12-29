import { hyphenate } from '@sumaq/site-kit/typography';

/**
 * Guiones blandos en las sílabas de los titulares de un texto en Markdown, para que
 * una palabra larga («Unternehmensgegenstand») no se parta a media letra en el móvil.
 * `Heading` ya lo hace con el título de la página; `Prose`, no.
 */
export function hyphenateHeadings(markdown: string | undefined, lang: string | undefined): string | undefined {
	return markdown?.replace(/^(#{1,6}[ \t]+)(.+)$/gm, (_, marks: string, text: string) => marks + hyphenate(text, lang));
}
