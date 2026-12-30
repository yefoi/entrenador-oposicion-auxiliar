export interface TopicNote {
  lead: string
  paragraphs: string[]
  example: {
    title: string
    premise: string
    steps: [string, string, string]
    source: string
    url: string
  }
}

export declare const topicNotes: Record<string, TopicNote>
