export interface SeoPage {
  path: string
  title: string
  h1?: string
  description: string
  intro: string
  sections: [string, string][]
  keywords: string[]
  rawHtml?: string
  blockId?: 'I' | 'II' | 'III' | 'IV'
}

export declare const blockPages: SeoPage[]
export declare const intentPages: SeoPage[]
