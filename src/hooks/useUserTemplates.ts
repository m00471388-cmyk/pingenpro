import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { CanvasSize, CanvasElement } from '@/components/template-builder/types';
import type { Json } from '@/integrations/supabase/types';

export interface UserTemplate {
  id: string;
  name: string;
  template_data: {
    canvasSize: CanvasSize;
    elements: CanvasElement[];
  };
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export function useUserTemplates() {
  const { user } = useAuth();
  const [templates, setTemplates] = useState<UserTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch user's templates
  const fetchTemplates = useCallback(async () => {
    if (!user) {
      setTemplates([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('user_templates')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;

      // Parse template_data from JSON
      const parsed = (data || []).map(t => ({
        ...t,
        template_data: typeof t.template_data === 'string' 
          ? JSON.parse(t.template_data) 
          : t.template_data,
      })) as UserTemplate[];

      setTemplates(parsed);
    } catch (error) {
      console.error('Error fetching templates:', error);
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Save new template
  const saveTemplate = useCallback(async (
    name: string,
    canvasSize: CanvasSize,
    elements: CanvasElement[],
    isPublic: boolean = false
  ): Promise<string | null> => {
    if (!user) {
      toast.error('Please sign in to save templates');
      return null;
    }

    try {
      setSaving(true);
      const templateData = { canvasSize, elements };

      const { data, error } = await supabase
        .from('user_templates')
        .insert([{
          user_id: user.id,
          name,
          template_data: JSON.parse(JSON.stringify(templateData)) as Json,
          is_public: isPublic,
        }])
        .select()
        .single();

      if (error) throw error;

      toast.success('Template saved successfully!');
      await fetchTemplates();
      return data.id;
    } catch (error) {
      console.error('Error saving template:', error);
      toast.error('Failed to save template');
      return null;
    } finally {
      setSaving(false);
    }
  }, [user, fetchTemplates]);

  // Update existing template
  const updateTemplate = useCallback(async (
    id: string,
    updates: {
      name?: string;
      canvasSize?: CanvasSize;
      elements?: CanvasElement[];
      isPublic?: boolean;
    }
  ): Promise<boolean> => {
    if (!user) {
      toast.error('Please sign in to update templates');
      return false;
    }

    try {
      setSaving(true);
      
      const updateData: Record<string, unknown> = {};
      if (updates.name) updateData.name = updates.name;
      if (updates.isPublic !== undefined) updateData.is_public = updates.isPublic;
      if (updates.canvasSize || updates.elements) {
        // Get existing template data first
        const existing = templates.find(t => t.id === id);
        if (existing) {
          updateData.template_data = {
            canvasSize: updates.canvasSize || existing.template_data.canvasSize,
            elements: updates.elements || existing.template_data.elements,
          };
        }
      }

      const { error } = await supabase
        .from('user_templates')
        .update(updateData)
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      toast.success('Template updated!');
      await fetchTemplates();
      return true;
    } catch (error) {
      console.error('Error updating template:', error);
      toast.error('Failed to update template');
      return false;
    } finally {
      setSaving(false);
    }
  }, [user, templates, fetchTemplates]);

  // Delete template
  const deleteTemplate = useCallback(async (id: string): Promise<boolean> => {
    if (!user) {
      toast.error('Please sign in to delete templates');
      return false;
    }

    try {
      const { error } = await supabase
        .from('user_templates')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      toast.success('Template deleted');
      setTemplates(prev => prev.filter(t => t.id !== id));
      return true;
    } catch (error) {
      console.error('Error deleting template:', error);
      toast.error('Failed to delete template');
      return false;
    }
  }, [user]);

  // Duplicate template
  const duplicateTemplate = useCallback(async (id: string): Promise<string | null> => {
    const template = templates.find(t => t.id === id);
    if (!template) return null;

    return saveTemplate(
      `${template.name} (Copy)`,
      template.template_data.canvasSize,
      template.template_data.elements,
      false
    );
  }, [templates, saveTemplate]);

  // Load templates on mount
  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  return {
    templates,
    loading,
    saving,
    fetchTemplates,
    saveTemplate,
    updateTemplate,
    deleteTemplate,
    duplicateTemplate,
  };
}
