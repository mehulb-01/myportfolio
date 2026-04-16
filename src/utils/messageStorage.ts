interface Message {
  id: string;
  name: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

class MessageStorage {
  private storageKey = 'portfolio_messages';

  // Get all messages
  getMessages(): Message[] {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) return [];
    
    try {
      const messages = JSON.parse(stored);
      return messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp)
      }));
    } catch {
      return [];
    }
  }

  // Add new message
  addMessage(name: string, message: string): Message {
    const newMessage: Message = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      timestamp: new Date(),
      read: false
    };

    const messages = this.getMessages();
    messages.unshift(newMessage); // Add to beginning
    
    localStorage.setItem(this.storageKey, JSON.stringify(messages));
    return newMessage;
  }

  // Mark message as read
  markAsRead(id: string): void {
    const messages = this.getMessages();
    const messageIndex = messages.findIndex(msg => msg.id === id);
    
    if (messageIndex !== -1) {
      messages[messageIndex].read = true;
      localStorage.setItem(this.storageKey, JSON.stringify(messages));
    }
  }

  // Mark all messages as read
  markAllAsRead(): void {
    const messages = this.getMessages();
    messages.forEach(msg => msg.read = true);
    localStorage.setItem(this.storageKey, JSON.stringify(messages));
  }

  // Delete message
  deleteMessage(id: string): void {
    const messages = this.getMessages();
    const filteredMessages = messages.filter(msg => msg.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filteredMessages));
  }

  // Clear all messages
  clearAllMessages(): void {
    localStorage.removeItem(this.storageKey);
  }

  // Get unread count
  getUnreadCount(): number {
    return this.getMessages().filter(msg => !msg.read).length;
  }

  // Export messages as JSON
  exportMessages(): string {
    return JSON.stringify(this.getMessages(), null, 2);
  }
}

export const messageStorage = new MessageStorage();
export type { Message };
