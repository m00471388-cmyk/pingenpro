export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_approved_emails: {
        Row: {
          added_by: string | null
          created_at: string
          email: string
          id: string
        }
        Insert: {
          added_by?: string | null
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          api_key: string
          created_at: string
          daily_limit: number
          id: string
          is_active: boolean
          last_reset_date: string | null
          updated_at: string
          usage_count: number
          user_id: string
        }
        Insert: {
          api_key?: string
          created_at?: string
          daily_limit?: number
          id?: string
          is_active?: boolean
          last_reset_date?: string | null
          updated_at?: string
          usage_count?: number
          user_id: string
        }
        Update: {
          api_key?: string
          created_at?: string
          daily_limit?: number
          id?: string
          is_active?: boolean
          last_reset_date?: string | null
          updated_at?: string
          usage_count?: number
          user_id?: string
        }
        Relationships: []
      }
      api_request_logs: {
        Row: {
          api_key_id: string | null
          created_at: string
          credits_used: number
          endpoint: string
          error_message: string | null
          id: string
          method: string
          response_time_ms: number
          status_code: number
          user_id: string | null
        }
        Insert: {
          api_key_id?: string | null
          created_at?: string
          credits_used?: number
          endpoint: string
          error_message?: string | null
          id?: string
          method: string
          response_time_ms?: number
          status_code: number
          user_id?: string | null
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          credits_used?: number
          endpoint?: string
          error_message?: string | null
          id?: string
          method?: string
          response_time_ms?: number
          status_code?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "api_request_logs_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      api_settings: {
        Row: {
          api_key: string | null
          created_at: string | null
          id: string
          is_enabled: boolean | null
          priority: number | null
          provider: string
          settings: Json | null
          updated_at: string | null
        }
        Insert: {
          api_key?: string | null
          created_at?: string | null
          id?: string
          is_enabled?: boolean | null
          priority?: number | null
          provider: string
          settings?: Json | null
          updated_at?: string | null
        }
        Update: {
          api_key?: string | null
          created_at?: string | null
          id?: string
          is_enabled?: boolean | null
          priority?: number | null
          provider?: string
          settings?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      app_config: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string
          category: string
          content: string
          created_at: string
          excerpt: string | null
          featured_image: string | null
          id: string
          is_published: boolean
          keywords: string[] | null
          meta_description: string | null
          meta_title: string | null
          published_at: string | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          author?: string
          category?: string
          content: string
          created_at?: string
          excerpt?: string | null
          featured_image?: string | null
          id?: string
          is_published?: boolean
          keywords?: string[] | null
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          content?: string
          created_at?: string
          excerpt?: string | null
          featured_image?: string | null
          id?: string
          is_published?: boolean
          keywords?: string[] | null
          meta_description?: string | null
          meta_title?: string | null
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string | null
          email: string
          id: string
          is_read: boolean | null
          message: string
          name: string
        }
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          is_read?: boolean | null
          message: string
          name: string
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          is_read?: boolean | null
          message?: string
          name?: string
        }
        Relationships: []
      }
      drip_email_log: {
        Row: {
          email_key: string
          id: string
          sent_at: string
          user_id: string
        }
        Insert: {
          email_key: string
          id?: string
          sent_at?: string
          user_id: string
        }
        Update: {
          email_key?: string
          id?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          source: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          source?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          source?: string | null
        }
        Relationships: []
      }
      feature_flags: {
        Row: {
          created_at: string
          description: string | null
          enabled: boolean
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      footer_links: {
        Row: {
          category: string
          created_at: string
          href: string
          icon_name: string | null
          id: string
          is_active: boolean
          label: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          href: string
          icon_name?: string | null
          id?: string
          is_active?: boolean
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          href?: string
          icon_name?: string | null
          id?: string
          is_active?: boolean
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      generated_pins: {
        Row: {
          created_at: string
          feed_id: string | null
          id: string
          pin_data: Json
          template_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          feed_id?: string | null
          id?: string
          pin_data?: Json
          template_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          feed_id?: string | null
          id?: string
          pin_data?: Json
          template_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "generated_pins_feed_id_fkey"
            columns: ["feed_id"]
            isOneToOne: false
            referencedRelation: "rss_feeds"
            referencedColumns: ["id"]
          },
        ]
      }
      hidden_templates: {
        Row: {
          hidden_at: string
          hidden_by: string
          id: number
        }
        Insert: {
          hidden_at?: string
          hidden_by: string
          id: number
        }
        Update: {
          hidden_at?: string
          hidden_by?: string
          id?: number
        }
        Relationships: []
      }
      lead_magnets: {
        Row: {
          created_at: string
          cta_text: string | null
          description: string | null
          frequency: string | null
          id: string
          is_active: boolean | null
          pdf_url: string | null
          show_on: string | null
          title: string
          trigger_type: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          cta_text?: string | null
          description?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          pdf_url?: string | null
          show_on?: string | null
          title?: string
          trigger_type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          cta_text?: string | null
          description?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          pdf_url?: string | null
          show_on?: string | null
          title?: string
          trigger_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pinterest_accounts: {
        Row: {
          access_token: string | null
          created_at: string
          id: string
          is_active: boolean
          is_mock: boolean
          pinterest_user_id: string | null
          profile_image: string | null
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
          username: string
        }
        Insert: {
          access_token?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_mock?: boolean
          pinterest_user_id?: string | null
          profile_image?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
          username?: string
        }
        Update: {
          access_token?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_mock?: boolean
          pinterest_user_id?: string | null
          profile_image?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      pinterest_boards: {
        Row: {
          board_id: string
          id: string
          last_synced: string
          name: string
          pin_count: number | null
          pinterest_account_id: string
          privacy: string | null
          thumbnail_url: string | null
        }
        Insert: {
          board_id: string
          id?: string
          last_synced?: string
          name: string
          pin_count?: number | null
          pinterest_account_id: string
          privacy?: string | null
          thumbnail_url?: string | null
        }
        Update: {
          board_id?: string
          id?: string
          last_synced?: string
          name?: string
          pin_count?: number | null
          pinterest_account_id?: string
          privacy?: string | null
          thumbnail_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pinterest_boards_pinterest_account_id_fkey"
            columns: ["pinterest_account_id"]
            isOneToOne: false
            referencedRelation: "pinterest_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_change_history: {
        Row: {
          change_type: string
          changed_by: string | null
          created_at: string
          id: string
          new_plan_id: string | null
          old_plan_id: string | null
          reason: string | null
          user_id: string
        }
        Insert: {
          change_type?: string
          changed_by?: string | null
          created_at?: string
          id?: string
          new_plan_id?: string | null
          old_plan_id?: string | null
          reason?: string | null
          user_id: string
        }
        Update: {
          change_type?: string
          changed_by?: string | null
          created_at?: string
          id?: string
          new_plan_id?: string | null
          old_plan_id?: string | null
          reason?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_change_history_new_plan_id_fkey"
            columns: ["new_plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_change_history_old_plan_id_fkey"
            columns: ["old_plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_features: {
        Row: {
          created_at: string
          feature_key: string
          feature_name: string
          id: string
          is_enabled: boolean
          limit_value: number
          plan_id: string
        }
        Insert: {
          created_at?: string
          feature_key: string
          feature_name: string
          id?: string
          is_enabled?: boolean
          limit_value?: number
          plan_id: string
        }
        Update: {
          created_at?: string
          feature_key?: string
          feature_name?: string
          id?: string
          is_enabled?: boolean
          limit_value?: number
          plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_features_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          annual_price: number | null
          annual_stripe_price_id: string | null
          badge_text: string | null
          billing_interval: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          price: number
          slug: string
          sort_order: number
          stripe_price_id: string | null
          stripe_product_id: string | null
          updated_at: string
        }
        Insert: {
          annual_price?: number | null
          annual_stripe_price_id?: string | null
          badge_text?: string | null
          billing_interval?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          price?: number
          slug: string
          sort_order?: number
          stripe_price_id?: string | null
          stripe_product_id?: string | null
          updated_at?: string
        }
        Update: {
          annual_price?: number | null
          annual_stripe_price_id?: string | null
          badge_text?: string | null
          billing_interval?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          slug?: string
          sort_order?: number
          stripe_price_id?: string | null
          stripe_product_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          referral_code: string | null
          unsubscribed: boolean
          updated_at: string
          user_id: string
          welcome_email_sent: boolean
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          referral_code?: string | null
          unsubscribed?: boolean
          updated_at?: string
          user_id: string
          welcome_email_sent?: boolean
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          referral_code?: string | null
          unsubscribed?: boolean
          updated_at?: string
          user_id?: string
          welcome_email_sent?: boolean
        }
        Relationships: []
      }
      referrals: {
        Row: {
          bonus_credits: number
          created_at: string
          id: string
          referred_id: string
          referrer_id: string
          reward_given: boolean
        }
        Insert: {
          bonus_credits?: number
          created_at?: string
          id?: string
          referred_id: string
          referrer_id: string
          reward_given?: boolean
        }
        Update: {
          bonus_credits?: number
          created_at?: string
          id?: string
          referred_id?: string
          referrer_id?: string
          reward_given?: boolean
        }
        Relationships: []
      }
      rss_feeds: {
        Row: {
          created_at: string
          id: string
          name: string | null
          url: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          name?: string | null
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string | null
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      scheduled_pins: {
        Row: {
          board_id: string
          board_name: string
          created_at: string
          error_message: string | null
          id: string
          pin_data: Json
          pinterest_account_id: string | null
          pinterest_pin_id: string | null
          posted_at: string | null
          retry_count: number
          scheduled_for: string
          status: string
          timezone: string
          updated_at: string
          user_id: string
        }
        Insert: {
          board_id: string
          board_name: string
          created_at?: string
          error_message?: string | null
          id?: string
          pin_data?: Json
          pinterest_account_id?: string | null
          pinterest_pin_id?: string | null
          posted_at?: string | null
          retry_count?: number
          scheduled_for: string
          status?: string
          timezone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          board_id?: string
          board_name?: string
          created_at?: string
          error_message?: string | null
          id?: string
          pin_data?: Json
          pinterest_account_id?: string | null
          pinterest_pin_id?: string | null
          posted_at?: string | null
          retry_count?: number
          scheduled_for?: string
          status?: string
          timezone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_pins_pinterest_account_id_fkey"
            columns: ["pinterest_account_id"]
            isOneToOne: false
            referencedRelation: "pinterest_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduler_logs: {
        Row: {
          created_at: string
          event_type: string
          id: string
          message: string
          metadata: Json | null
          scheduled_pin_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          message: string
          metadata?: Json | null
          scheduled_pin_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          message?: string
          metadata?: Json | null
          scheduled_pin_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduler_logs_scheduled_pin_id_fkey"
            columns: ["scheduled_pin_id"]
            isOneToOne: false
            referencedRelation: "scheduled_pins"
            referencedColumns: ["id"]
          },
        ]
      }
      seo_settings: {
        Row: {
          canonical_url: string | null
          created_at: string
          id: string
          meta_description: string | null
          meta_title: string | null
          no_follow: boolean
          no_index: boolean
          og_image: string | null
          page_path: string
          structured_data: Json | null
          updated_at: string
        }
        Insert: {
          canonical_url?: string | null
          created_at?: string
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          no_follow?: boolean
          no_index?: boolean
          og_image?: string | null
          page_path: string
          structured_data?: Json | null
          updated_at?: string
        }
        Update: {
          canonical_url?: string | null
          created_at?: string
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          no_follow?: boolean
          no_index?: boolean
          og_image?: string | null
          page_path?: string
          structured_data?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          created_at: string
          id: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          created_at?: string
          id?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          id: string
          plan_id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          plan_id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          plan_id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      usage_history: {
        Row: {
          count: number
          created_at: string
          feature_key: string
          id: string
          period_end: string
          period_start: string
          user_id: string
        }
        Insert: {
          count?: number
          created_at?: string
          feature_key: string
          id?: string
          period_end: string
          period_start: string
          user_id: string
        }
        Update: {
          count?: number
          created_at?: string
          feature_key?: string
          id?: string
          period_end?: string
          period_start?: string
          user_id?: string
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          credits_remaining: number
          credits_used_this_period: number
          id: string
          monthly_allowance: number
          period_end: string
          period_start: string
          updated_at: string
          user_id: string
        }
        Insert: {
          credits_remaining?: number
          credits_used_this_period?: number
          id?: string
          monthly_allowance?: number
          period_end?: string
          period_start?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          credits_remaining?: number
          credits_used_this_period?: number
          id?: string
          monthly_allowance?: number
          period_end?: string
          period_start?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_limit_overrides: {
        Row: {
          applied_by: string | null
          created_at: string
          expires_at: string | null
          feature_key: string
          id: string
          override_limit: number
          reason: string | null
          user_id: string
        }
        Insert: {
          applied_by?: string | null
          created_at?: string
          expires_at?: string | null
          feature_key: string
          id?: string
          override_limit: number
          reason?: string | null
          user_id: string
        }
        Update: {
          applied_by?: string | null
          created_at?: string
          expires_at?: string | null
          feature_key?: string
          id?: string
          override_limit?: number
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_templates: {
        Row: {
          created_at: string
          id: string
          is_public: boolean | null
          name: string
          template_data: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_public?: boolean | null
          name: string
          template_data?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_public?: boolean | null
          name?: string
          template_data?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      deduct_credits: {
        Args: { p_amount: number; p_user_id: string }
        Returns: boolean
      }
      get_current_user_email: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_business_user: { Args: { _user_id: string }; Returns: boolean }
      no_admins_exist: { Args: never; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
