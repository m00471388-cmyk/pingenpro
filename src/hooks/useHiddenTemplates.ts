import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export function useHiddenTemplates() {
  const { user } = useAuth();
  const [hiddenIds, setHiddenIds] = useState<Set<number>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  const fetchHidden = useCallback(async () => {
    const { data, error } = await supabase
      .from('hidden_templates')
      .select('id');
    if (!error && data) {
      setHiddenIds(new Set(data.map((r: any) => r.id)));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchHidden();
  }, [fetchHidden]);

  const hideTemplates = useCallback(async (ids: number[]) => {
    if (!user) return;
    const rows = ids.map(id => ({ id, hidden_by: user.id }));
    const { error } = await supabase.from('hidden_templates').insert(rows);
    if (error) {
      toast({ title: 'Error', description: 'Failed to hide templates', variant: 'destructive' });
      return;
    }
    setHiddenIds(prev => {
      const next = new Set(prev);
      ids.forEach(id => next.add(id));
      return next;
    });
    toast({ title: 'Done', description: `${ids.length} template(s) hidden` });
  }, [user]);

  const unhideTemplate = useCallback(async (id: number) => {
    const { error } = await supabase.from('hidden_templates').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error', description: 'Failed to restore template', variant: 'destructive' });
      return;
    }
    setHiddenIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    toast({ title: 'Restored', description: `Template #${id} restored` });
  }, []);

  return { hiddenIds, isLoading, hideTemplates, unhideTemplate };
}
