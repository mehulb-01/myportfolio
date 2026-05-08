interface PageView {
  id: string;
  timestamp: string;
  pathname: string;
  referrer: string;
  userAgent: string;
  screenResolution: string;
}

class ViewTracker {
  private storageKey = 'portfolio_page_views';
  private sessionKey = 'portfolio_view_tracked';

  // Get all views
  getViews(): PageView[] {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) return [];
    
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }

  // Track a new view (only once per session)
  trackView(): PageView | null {
    // Check if already tracked in this session
    if (sessionStorage.getItem(this.sessionKey)) {
      return null;
    }

    const views = this.getViews();
    const newView: PageView = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      pathname: window.location.pathname,
      referrer: document.referrer || 'direct',
      userAgent: navigator.userAgent.slice(0, 100),
      screenResolution: `${window.screen.width}x${window.screen.height}`,
    };

    views.unshift(newView);
    
    // Keep only last 1000 views to prevent storage overflow
    const trimmedViews = views.slice(0, 1000);
    
    localStorage.setItem(this.storageKey, JSON.stringify(trimmedViews));
    sessionStorage.setItem(this.sessionKey, 'true');
    
    return newView;
  }

  // Get total view count
  getTotalViews(): number {
    return this.getViews().length;
  }

  // Get views from last N days
  getViewsFromLastDays(days: number): PageView[] {
    const views = this.getViews();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    
    return views.filter(view => new Date(view.timestamp) >= cutoff);
  }

  // Get today's views
  getTodayViews(): PageView[] {
    const views = this.getViews();
    const today = new Date().toDateString();
    
    return views.filter(view => new Date(view.timestamp).toDateString() === today);
  }

  // Get unique screen resolutions (proxy for unique devices)
  getUniqueDevices(): number {
    const views = this.getViews();
    const resolutions = new Set(views.map(v => v.screenResolution));
    return resolutions.size;
  }

  // Get top referrers
  getTopReferrers(limit: number = 5): { referrer: string; count: number }[] {
    const views = this.getViews();
    const referrerCounts: Record<string, number> = {};
    
    views.forEach(view => {
      const ref = view.referrer || 'direct';
      referrerCounts[ref] = (referrerCounts[ref] || 0) + 1;
    });

    return Object.entries(referrerCounts)
      .map(([referrer, count]) => ({ referrer, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  // Clear all views
  clearAllViews(): void {
    localStorage.removeItem(this.storageKey);
  }

  // Export views as JSON
  exportViews(): string {
    const views = this.getViews();
    return JSON.stringify(views, null, 2);
  }
}

export const viewTracker = new ViewTracker();
export type { PageView };
