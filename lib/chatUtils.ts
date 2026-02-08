export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp?: Date;
}

export class ChatUtils {
  static createMessage(
    id: number,
    text: string,
    sender: 'user' | 'ai',
    timestamp: Date = new Date()
  ): ChatMessage {
    return {
      id,
      text,
      sender,
      timestamp
    };
  }

  static addUserMessage(id: number, text: string): ChatMessage {
    return this.createMessage(id, text, 'user');
  }

  static addAiMessage(id: number, text: string): ChatMessage {
    return this.createMessage(id, text, 'ai');
  }
}