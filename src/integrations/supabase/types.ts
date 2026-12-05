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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      _bk_2122_profiles: {
        Row: {
          avatar_url: string | null
          banned: boolean | null
          bio: string | null
          card_color: string | null
          card_theme_id: string | null
          created_at: string | null
          dm_open: boolean | null
          email: string | null
          full_name: string | null
          hide_university_number: boolean | null
          id: string | null
          major: Database["public"]["Enums"]["major_code"] | null
          must_change_password: boolean | null
          points: number | null
          points_adjustment: number | null
          suspended_until: string | null
          terms_accepted_at: string | null
          theme: string | null
          university_number: string | null
          updated_at: string | null
          verified: boolean | null
          warning_count: number | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          banned?: boolean | null
          bio?: string | null
          card_color?: string | null
          card_theme_id?: string | null
          created_at?: string | null
          dm_open?: boolean | null
          email?: string | null
          full_name?: string | null
          hide_university_number?: boolean | null
          id?: string | null
          major?: Database["public"]["Enums"]["major_code"] | null
          must_change_password?: boolean | null
          points?: number | null
          points_adjustment?: number | null
          suspended_until?: string | null
          terms_accepted_at?: string | null
          theme?: string | null
          university_number?: string | null
          updated_at?: string | null
          verified?: boolean | null
          warning_count?: number | null
          year?: number | null
        }
        Update: {
          avatar_url?: string | null
          banned?: boolean | null
          bio?: string | null
          card_color?: string | null
          card_theme_id?: string | null
          created_at?: string | null
          dm_open?: boolean | null
          email?: string | null
          full_name?: string | null
          hide_university_number?: boolean | null
          id?: string | null
          major?: Database["public"]["Enums"]["major_code"] | null
          must_change_password?: boolean | null
          points?: number | null
          points_adjustment?: number | null
          suspended_until?: string | null
          terms_accepted_at?: string | null
          theme?: string | null
          university_number?: string | null
          updated_at?: string | null
          verified?: boolean | null
          warning_count?: number | null
          year?: number | null
        }
        Relationships: []
      }
      _bk_216_dm_policies: {
        Row: {
          backed_up_at: string | null
          cmd: string | null
          policyname: unknown
          qual: string | null
          with_check: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          cmd?: string | null
          policyname?: unknown
          qual?: string | null
          with_check?: string | null
        }
        Update: {
          backed_up_at?: string | null
          cmd?: string | null
          policyname?: unknown
          qual?: string | null
          with_check?: string | null
        }
        Relationships: []
      }
      _bk_216_dm_requests: {
        Row: {
          backed_up_at: string | null
          conversation_id: string | null
          created_at: string | null
          id: string | null
          recipient_id: string | null
          sender_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          recipient_id?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Update: {
          backed_up_at?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          recipient_id?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      _bk_216_messages_read_at: {
        Row: {
          backed_up_at: string | null
          id: string | null
          read_at: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          id?: string | null
          read_at?: string | null
        }
        Update: {
          backed_up_at?: string | null
          id?: string | null
          read_at?: string | null
        }
        Relationships: []
      }
      _bk_217_functions: {
        Row: {
          backed_up_at: string | null
          def: string | null
          proname: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Update: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Relationships: []
      }
      _bk_217_members_read: {
        Row: {
          backed_up_at: string | null
          conversation_id: string | null
          last_read_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          conversation_id?: string | null
          last_read_at?: string | null
          user_id?: string | null
        }
        Update: {
          backed_up_at?: string | null
          conversation_id?: string | null
          last_read_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      _bk_217_migrations: {
        Row: {
          name: string
          ran_at: string
        }
        ComputedFields: never
        Insert: {
          name: string
          ran_at?: string
        }
        Update: {
          name?: string
          ran_at?: string
        }
        Relationships: []
      }
      _bk_217_policies: {
        Row: {
          backed_up_at: string | null
          cmd: string | null
          permissive: string | null
          policyname: unknown
          qual: string | null
          tablename: unknown
          with_check: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          tablename?: unknown
          with_check?: string | null
        }
        Update: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          tablename?: unknown
          with_check?: string | null
        }
        Relationships: []
      }
      _bk_217_profiles_guard: {
        Row: {
          backed_up_at: string | null
          card_theme_id: string | null
          full_name: string | null
          id: string | null
          points_adjustment: number | null
          university_number: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          card_theme_id?: string | null
          full_name?: string | null
          id?: string | null
          points_adjustment?: number | null
          university_number?: string | null
        }
        Update: {
          backed_up_at?: string | null
          card_theme_id?: string | null
          full_name?: string | null
          id?: string | null
          points_adjustment?: number | null
          university_number?: string | null
        }
        Relationships: []
      }
      _bk_218_notifications: {
        Row: {
          actor_avatar: string | null
          actor_id: string | null
          actor_name: string | null
          backed_up_at: string | null
          body: string | null
          created_at: string | null
          id: string | null
          link: string | null
          priority: string | null
          read: boolean | null
          recipient_id: string | null
          title: string | null
          type: string | null
        }
        ComputedFields: never
        Insert: {
          actor_avatar?: string | null
          actor_id?: string | null
          actor_name?: string | null
          backed_up_at?: string | null
          body?: string | null
          created_at?: string | null
          id?: string | null
          link?: string | null
          priority?: string | null
          read?: boolean | null
          recipient_id?: string | null
          title?: string | null
          type?: string | null
        }
        Update: {
          actor_avatar?: string | null
          actor_id?: string | null
          actor_name?: string | null
          backed_up_at?: string | null
          body?: string | null
          created_at?: string | null
          id?: string | null
          link?: string | null
          priority?: string | null
          read?: boolean | null
          recipient_id?: string | null
          title?: string | null
          type?: string | null
        }
        Relationships: []
      }
      _bk_ach_admin_20261130: {
        Row: {
          key: string | null
          unlocked_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          key?: string | null
          unlocked_at?: string | null
          user_id?: string | null
        }
        Update: {
          key?: string | null
          unlocked_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      _bk_anonowner_fix_20261203: {
        Row: {
          def: string | null
          note: string | null
        }
        ComputedFields: never
        Insert: {
          def?: string | null
          note?: string | null
        }
        Update: {
          def?: string | null
          note?: string | null
        }
        Relationships: []
      }
      _bk_app_version_20261130: {
        Row: {
          apk_url: string | null
          id: number | null
          latest_version_code: number | null
          latest_version_name: string | null
          min_supported_version_code: number | null
          notes: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          apk_url?: string | null
          id?: number | null
          latest_version_code?: number | null
          latest_version_name?: string | null
          min_supported_version_code?: number | null
          notes?: string | null
          updated_at?: string | null
        }
        Update: {
          apk_url?: string | null
          id?: number | null
          latest_version_code?: number | null
          latest_version_name?: string | null
          min_supported_version_code?: number | null
          notes?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      _bk_cleanup_authusers: {
        Row: {
          created_at: string | null
          email: string | null
          id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string | null
        }
        Relationships: []
      }
      _bk_cleanup_conversations: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string | null
          is_group: boolean | null
          name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          is_group?: boolean | null
          name?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string | null
          is_group?: boolean | null
          name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      _bk_cleanup_dm_requests: {
        Row: {
          conversation_id: string | null
          created_at: string | null
          id: string | null
          recipient_id: string | null
          sender_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          recipient_id?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Update: {
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          recipient_id?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      _bk_cleanup_members: {
        Row: {
          conversation_id: string | null
          hidden_at: string | null
          joined_at: string | null
          last_read_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          hidden_at?: string | null
          joined_at?: string | null
          last_read_at?: string | null
          user_id?: string | null
        }
        Update: {
          conversation_id?: string | null
          hidden_at?: string | null
          joined_at?: string | null
          last_read_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      _bk_cleanup_messages: {
        Row: {
          content: string | null
          conversation_id: string | null
          created_at: string | null
          id: string | null
          read_at: string | null
          reply_to_id: string | null
          sender_id: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          read_at?: string | null
          reply_to_id?: string | null
          sender_id?: string | null
        }
        Update: {
          content?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          read_at?: string | null
          reply_to_id?: string | null
          sender_id?: string | null
        }
        Relationships: []
      }
      _bk_cleanup_profiles: {
        Row: {
          avatar_url: string | null
          banned: boolean | null
          bio: string | null
          card_theme_id: string | null
          created_at: string | null
          dm_open: boolean | null
          email: string | null
          full_name: string | null
          hide_university_number: boolean | null
          id: string | null
          major: Database["public"]["Enums"]["major_code"] | null
          must_change_password: boolean | null
          points: number | null
          points_adjustment: number | null
          suspended_until: string | null
          terms_accepted_at: string | null
          theme: string | null
          university_number: string | null
          updated_at: string | null
          verified: boolean | null
          warning_count: number | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          banned?: boolean | null
          bio?: string | null
          card_theme_id?: string | null
          created_at?: string | null
          dm_open?: boolean | null
          email?: string | null
          full_name?: string | null
          hide_university_number?: boolean | null
          id?: string | null
          major?: Database["public"]["Enums"]["major_code"] | null
          must_change_password?: boolean | null
          points?: number | null
          points_adjustment?: number | null
          suspended_until?: string | null
          terms_accepted_at?: string | null
          theme?: string | null
          university_number?: string | null
          updated_at?: string | null
          verified?: boolean | null
          warning_count?: number | null
          year?: number | null
        }
        Update: {
          avatar_url?: string | null
          banned?: boolean | null
          bio?: string | null
          card_theme_id?: string | null
          created_at?: string | null
          dm_open?: boolean | null
          email?: string | null
          full_name?: string | null
          hide_university_number?: boolean | null
          id?: string | null
          major?: Database["public"]["Enums"]["major_code"] | null
          must_change_password?: boolean | null
          points?: number | null
          points_adjustment?: number | null
          suspended_until?: string | null
          terms_accepted_at?: string | null
          theme?: string | null
          university_number?: string | null
          updated_at?: string | null
          verified?: boolean | null
          warning_count?: number | null
          year?: number | null
        }
        Relationships: []
      }
      _bk_cleanup_user_roles: {
        Row: {
          created_at: string | null
          id: string | null
          role: Database["public"]["Enums"]["app_role"] | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string | null
        }
        Relationships: []
      }
      _bk_created_at_fix_20261203: {
        Row: {
          at: string | null
          def: string | null
        }
        ComputedFields: never
        Insert: {
          at?: string | null
          def?: string | null
        }
        Update: {
          at?: string | null
          def?: string | null
        }
        Relationships: []
      }
      _bk_dmfix_cm_policies: {
        Row: {
          backed_up_at: string | null
          cmd: string | null
          permissive: string | null
          policyname: unknown
          qual: string | null
          with_check: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          with_check?: string | null
        }
        Update: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          with_check?: string | null
        }
        Relationships: []
      }
      _bk_dmfix_dm_requests: {
        Row: {
          backed_up_at: string | null
          conversation_id: string | null
          created_at: string | null
          id: string | null
          recipient_id: string | null
          sender_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          recipient_id?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Update: {
          backed_up_at?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          recipient_id?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      _bk_dmfix_functions: {
        Row: {
          backed_up_at: string | null
          def: string | null
          proname: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Update: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Relationships: []
      }
      _bk_fix_2026_11_28: {
        Row: {
          backed_up_at: string | null
          def: string | null
          proname: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Update: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Relationships: []
      }
      _bk_grants_sweep: {
        Row: {
          backed_up_at: string | null
          grantee: unknown
          privilege_type: string | null
          table_name: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          grantee?: unknown
          privilege_type?: string | null
          table_name?: unknown
        }
        Update: {
          backed_up_at?: string | null
          grantee?: unknown
          privilege_type?: string | null
          table_name?: unknown
        }
        Relationships: []
      }
      _bk_mentions_fn: {
        Row: {
          backed_up_at: string | null
          def: string | null
          proname: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Update: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Relationships: []
      }
      _bk_msgrep_message_reports: {
        Row: {
          backed_up_at: string | null
          conversation_id: string | null
          created_at: string | null
          id: string | null
          note: string | null
          reason: string | null
          reported_user_id: string | null
          reporter_id: string | null
          status: Database["public"]["Enums"]["report_status"] | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          note?: string | null
          reason?: string | null
          reported_user_id?: string | null
          reporter_id?: string | null
          status?: Database["public"]["Enums"]["report_status"] | null
        }
        Update: {
          backed_up_at?: string | null
          conversation_id?: string | null
          created_at?: string | null
          id?: string | null
          note?: string | null
          reason?: string | null
          reported_user_id?: string | null
          reporter_id?: string | null
          status?: Database["public"]["Enums"]["report_status"] | null
        }
        Relationships: []
      }
      _bk_msgrep_policies: {
        Row: {
          backed_up_at: string | null
          cmd: string | null
          permissive: string | null
          policyname: unknown
          qual: string | null
          tablename: unknown
          with_check: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          tablename?: unknown
          with_check?: string | null
        }
        Update: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          tablename?: unknown
          with_check?: string | null
        }
        Relationships: []
      }
      _bk_profiles_points_20261128: {
        Row: {
          at: string | null
          id: string | null
          points: number | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          at?: string | null
          id?: string | null
          points?: number | null
          verified?: boolean | null
        }
        Update: {
          at?: string | null
          id?: string | null
          points?: number | null
          verified?: boolean | null
        }
        Relationships: []
      }
      _bk_realtime_fix_20261203: {
        Row: {
          at: string | null
          note: string | null
        }
        ComputedFields: never
        Insert: {
          at?: string | null
          note?: string | null
        }
        Update: {
          at?: string | null
          note?: string | null
        }
        Relationships: []
      }
      _bk_redeem_fn: {
        Row: {
          backed_up_at: string | null
          def: string | null
          proname: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Update: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Relationships: []
      }
      _bk_roles_grants: {
        Row: {
          backed_up_at: string | null
          grantee: unknown
          privilege_type: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          grantee?: unknown
          privilege_type?: string | null
        }
        Update: {
          backed_up_at?: string | null
          grantee?: unknown
          privilege_type?: string | null
        }
        Relationships: []
      }
      _bk_teacher_functions: {
        Row: {
          backed_up_at: string | null
          def: string | null
          proname: unknown
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Update: {
          backed_up_at?: string | null
          def?: string | null
          proname?: unknown
        }
        Relationships: []
      }
      _bk_teacher_policies: {
        Row: {
          backed_up_at: string | null
          cmd: string | null
          permissive: string | null
          policyname: unknown
          qual: string | null
          tablename: unknown
          with_check: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          tablename?: unknown
          with_check?: string | null
        }
        Update: {
          backed_up_at?: string | null
          cmd?: string | null
          permissive?: string | null
          policyname?: unknown
          qual?: string | null
          tablename?: unknown
          with_check?: string | null
        }
        Relationships: []
      }
      _bk_teacher_profiles: {
        Row: {
          backed_up_at: string | null
          hide_university_number: boolean | null
          id: string | null
          university_number: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          hide_university_number?: boolean | null
          id?: string | null
          university_number?: string | null
        }
        Update: {
          backed_up_at?: string | null
          hide_university_number?: boolean | null
          id?: string | null
          university_number?: string | null
        }
        Relationships: []
      }
      _bk_teacher_user_roles: {
        Row: {
          backed_up_at: string | null
          created_at: string | null
          id: string | null
          role: Database["public"]["Enums"]["app_role"] | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          created_at?: string | null
          id?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string | null
        }
        Update: {
          backed_up_at?: string | null
          created_at?: string | null
          id?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string | null
        }
        Relationships: []
      }
      admin_actions: {
        Row: {
          action: string
          admin_id: string
          created_at: string
          details: Json | null
          id: string
          target_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_id: string
          created_at?: string
          details?: Json | null
          id?: string
          target_user_id?: string | null
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string
          details?: Json | null
          id?: string
          target_user_id?: string | null
        }
        Relationships: []
      }
      ai_helper_usage: {
        Row: {
          count: number
          day: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          day: string
          user_id: string
        }
        Update: {
          count?: number
          day?: string
          user_id?: string
        }
        Relationships: []
      }
      anonymous_authors: {
        Row: {
          author_id: string
          content_id: string
          content_type: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content_id: string
          content_type: string
          created_at?: string
        }
        Update: {
          author_id?: string
          content_id?: string
          content_type?: string
          created_at?: string
        }
        Relationships: []
      }
      app_version: {
        Row: {
          apk_url: string
          id: number
          latest_version_code: number
          latest_version_name: string
          min_supported_version_code: number
          notes: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apk_url?: string
          id?: number
          latest_version_code: number
          latest_version_name: string
          min_supported_version_code?: number
          notes?: string
          updated_at?: string
        }
        Update: {
          apk_url?: string
          id?: number
          latest_version_code?: number
          latest_version_name?: string
          min_supported_version_code?: number
          notes?: string
          updated_at?: string
        }
        Relationships: []
      }
      banned_words: {
        Row: {
          created_at: string
          id: string
          word: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          word: string
        }
        Update: {
          created_at?: string
          id?: string
          word?: string
        }
        Relationships: []
      }
      blocked_users: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
        }
        Relationships: []
      }
      comments: {
        Row: {
          author_id: string | null
          content: string
          created_at: string
          id: string
          is_anonymous: boolean
          parent_id: string | null
          post_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          content: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          parent_id?: string | null
          post_id: string
        }
        Update: {
          author_id?: string | null
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          parent_id?: string | null
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      content_mentions: {
        Row: {
          author_id: string
          comment_id: string | null
          created_at: string
          id: string
          mentioned_user_id: string
          post_id: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          comment_id?: string | null
          created_at?: string
          id?: string
          mentioned_user_id: string
          post_id?: string | null
          source: string
        }
        Update: {
          author_id?: string
          comment_id?: string | null
          created_at?: string
          id?: string
          mentioned_user_id?: string
          post_id?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_mentions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_mentions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_mentions_mentioned_user_id_fkey"
            columns: ["mentioned_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_mentions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_members: {
        Row: {
          conversation_id: string
          hidden_at: string | null
          joined_at: string
          last_read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          hidden_at?: string | null
          joined_at?: string
          last_read_at?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          hidden_at?: string | null
          joined_at?: string
          last_read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_members_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_group: boolean
          name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_group?: boolean
          name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_group?: boolean
          name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      course_links: {
        Row: {
          course_id: string
          created_at: string
          created_by: string | null
          id: string
          is_important: boolean
          lecture_id: string | null
          link_type: string | null
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_important?: boolean
          lecture_id?: string | null
          link_type?: string | null
          title: string
          url: string
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_important?: boolean
          lecture_id?: string | null
          link_type?: string | null
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_links_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_links_lecture_id_fkey"
            columns: ["lecture_id"]
            isOneToOne: false
            referencedRelation: "lectures"
            referencedColumns: ["id"]
          },
        ]
      }
      course_ratings: {
        Row: {
          course_id: string
          created_at: string
          rating: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          rating: number
          updated_at?: string
          user_id: string
        }
        Update: {
          course_id?: string
          created_at?: string
          rating?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_ratings_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_updates: {
        Row: {
          author_id: string
          content: string
          course_id: string
          created_at: string
          id: string
          image_paths: string[]
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          course_id: string
          created_at?: string
          id?: string
          image_paths?: string[]
        }
        Update: {
          author_id?: string
          content?: string
          course_id?: string
          created_at?: string
          id?: string
          image_paths?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "course_updates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          major: Database["public"]["Enums"]["major_code"]
          name: string
          schedule: Json | null
          semester: number
          teacher_id: string | null
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          major: Database["public"]["Enums"]["major_code"]
          name: string
          schedule?: Json | null
          semester: number
          teacher_id?: string | null
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          major?: Database["public"]["Enums"]["major_code"]
          name?: string
          schedule?: Json | null
          semester?: number
          teacher_id?: string | null
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          platform?: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dm_requests: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          recipient_id: string
          sender_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          recipient_id: string
          sender_id: string
          status?: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          recipient_id?: string
          sender_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "dm_requests_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: true
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dm_requests_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dm_requests_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dq_assignments: {
        Row: {
          answered_at: string | null
          assigned_at: string
          chosen: number | null
          correct: boolean | null
          day: string
          points: number
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          assigned_at?: string
          chosen?: number | null
          correct?: boolean | null
          day: string
          points?: number
          question_id: string
          user_id: string
        }
        Update: {
          answered_at?: string | null
          assigned_at?: string
          chosen?: number | null
          correct?: boolean | null
          day?: string
          points?: number
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dq_assignments_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "dq_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dq_assignments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dq_prefs: {
        Row: {
          level: number
          subject_ids: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          level?: number
          subject_ids?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          level?: number
          subject_ids?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dq_prefs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dq_questions: {
        Row: {
          active: boolean
          body: string
          body_hash: string | null
          correct_index: number
          created_at: string
          difficulty: number
          explanation: string | null
          id: string
          level: number
          major: Database["public"]["Enums"]["major_code"] | null
          options: NonNullable<Json>
          subject_id: string | null
          track: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          body: string
          body_hash?: never
          correct_index: number
          created_at?: string
          difficulty?: number
          explanation?: string | null
          id?: string
          level: number
          major?: Database["public"]["Enums"]["major_code"] | null
          options: NonNullable<Json>
          subject_id?: string | null
          track: string
        }
        Update: {
          active?: boolean
          body?: string
          body_hash?: never
          correct_index?: number
          created_at?: string
          difficulty?: number
          explanation?: string | null
          id?: string
          level?: number
          major?: Database["public"]["Enums"]["major_code"] | null
          options?: NonNullable<Json>
          subject_id?: string | null
          track?: string
        }
        Relationships: [
          {
            foreignKeyName: "dq_questions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "dq_subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      dq_streaks: {
        Row: {
          best_streak: number
          current_streak: number
          last_day: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_streak?: number
          current_streak?: number
          last_day?: string | null
          user_id: string
        }
        Update: {
          best_streak?: number
          current_streak?: number
          last_day?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dq_streaks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dq_subjects: {
        Row: {
          id: string
          name_ar: string
          name_en: string
          sort: number
          track: string
        }
        ComputedFields: never
        Insert: {
          id: string
          name_ar: string
          name_en: string
          sort?: number
          track: string
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
          sort?: number
          track?: string
        }
        Relationships: []
      }
      lecture_comments: {
        Row: {
          author_id: string
          content: string
          created_at: string
          id: string
          lecture_id: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          id?: string
          lecture_id: string
          parent_id?: string | null
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          lecture_id?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lecture_comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lecture_comments_lecture_id_fkey"
            columns: ["lecture_id"]
            isOneToOne: false
            referencedRelation: "lectures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lecture_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "lecture_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      lectures: {
        Row: {
          course_id: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lectures_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lectures_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      login_lookup_checks: {
        Row: {
          at: string
          caller: string
          id: number
        }
        ComputedFields: never
        Insert: {
          at?: string
          caller: string
          id?: number
        }
        Update: {
          at?: string
          caller?: string
          id?: number
        }
        Relationships: []
      }
      major_cups: {
        Row: {
          avg: number
          created_at: string
          pool: number
          week_start: string
          winner: Database["public"]["Enums"]["major_code"] | null
        }
        ComputedFields: never
        Insert: {
          avg?: number
          created_at?: string
          pool?: number
          week_start: string
          winner?: Database["public"]["Enums"]["major_code"] | null
        }
        Update: {
          avg?: number
          created_at?: string
          pool?: number
          week_start?: string
          winner?: Database["public"]["Enums"]["major_code"] | null
        }
        Relationships: []
      }
      message_reactions: {
        Row: {
          created_at: string
          id: string
          message_id: string
          reaction: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          reaction: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          reaction?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reports: {
        Row: {
          conversation_id: string | null
          created_at: string
          id: string
          message_content: string | null
          message_id: string | null
          note: string | null
          reason: string
          reported_user_id: string
          reporter_id: string
          status: Database["public"]["Enums"]["report_status"]
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          message_content?: string | null
          message_id?: string | null
          note?: string | null
          reason: string
          reported_user_id: string
          reporter_id: string
          status?: Database["public"]["Enums"]["report_status"]
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          message_content?: string | null
          message_id?: string | null
          note?: string | null
          reason?: string
          reported_user_id?: string
          reporter_id?: string
          status?: Database["public"]["Enums"]["report_status"]
        }
        Relationships: [
          {
            foreignKeyName: "message_reports_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_reports_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          read_at: string | null
          reply_to_id: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          read_at?: string | null
          reply_to_id?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          read_at?: string | null
          reply_to_id?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      name_change_requests: {
        Row: {
          contact_info: string | null
          created_at: string
          current_name: string
          id: string
          processed_at: string | null
          reason: string
          requested_name: string
          status: string
          university_number: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_info?: string | null
          created_at?: string
          current_name: string
          id?: string
          processed_at?: string | null
          reason?: string
          requested_name: string
          status?: string
          university_number?: string | null
          user_id: string
        }
        Update: {
          contact_info?: string | null
          created_at?: string
          current_name?: string
          id?: string
          processed_at?: string | null
          reason?: string
          requested_name?: string
          status?: string
          university_number?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "name_change_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          actor_avatar: string | null
          actor_id: string | null
          actor_name: string | null
          body: string
          created_at: string
          id: string
          link: string | null
          priority: string
          read: boolean
          recipient_id: string
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          actor_avatar?: string | null
          actor_id?: string | null
          actor_name?: string | null
          body: string
          created_at?: string
          id?: string
          link?: string | null
          priority?: string
          read?: boolean
          recipient_id: string
          title: string
          type?: string
        }
        Update: {
          actor_avatar?: string | null
          actor_id?: string | null
          actor_name?: string | null
          body?: string
          created_at?: string
          id?: string
          link?: string | null
          priority?: string
          read?: boolean
          recipient_id?: string
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pinned_cards: {
        Row: {
          action_button_text: string | null
          action_button_url: string | null
          badge_text: string
          blocks: NonNullable<Json>
          created_at: string
          description: string
          enabled: boolean
          end_date: string | null
          id: string
          image_url: string | null
          participants: NonNullable<Json>
          poll_options: NonNullable<Json>
          style: NonNullable<Json>
          target_major: string | null
          target_year: number | null
          theme: string
          title: string
          type: string
          updated_at: string
          votes: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action_button_text?: string | null
          action_button_url?: string | null
          badge_text: string
          blocks?: NonNullable<Json>
          created_at?: string
          description: string
          enabled?: boolean
          end_date?: string | null
          id: string
          image_url?: string | null
          participants?: NonNullable<Json>
          poll_options?: NonNullable<Json>
          style?: NonNullable<Json>
          target_major?: string | null
          target_year?: number | null
          theme: string
          title: string
          type: string
          updated_at?: string
          votes?: NonNullable<Json>
        }
        Update: {
          action_button_text?: string | null
          action_button_url?: string | null
          badge_text?: string
          blocks?: NonNullable<Json>
          created_at?: string
          description?: string
          enabled?: boolean
          end_date?: string | null
          id?: string
          image_url?: string | null
          participants?: NonNullable<Json>
          poll_options?: NonNullable<Json>
          style?: NonNullable<Json>
          target_major?: string | null
          target_year?: number | null
          theme?: string
          title?: string
          type?: string
          updated_at?: string
          votes?: NonNullable<Json>
        }
        Relationships: []
      }
      points_adjustments_log: {
        Row: {
          by_user: string | null
          created_at: string
          delta: number
          id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          by_user?: string | null
          created_at?: string
          delta: number
          id?: never
          user_id: string
        }
        Update: {
          by_user?: string | null
          created_at?: string
          delta?: number
          id?: never
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "points_adjustments_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      post_poll_options: {
        Row: {
          id: string
          position: number
          post_id: string
          text: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          position: number
          post_id: string
          text: string
        }
        Update: {
          id?: string
          position?: number
          post_id?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_poll_options_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "post_polls"
            referencedColumns: ["post_id"]
          },
        ]
      }
      post_poll_votes: {
        Row: {
          option_id: string
          post_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          option_id: string
          post_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          option_id?: string
          post_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_poll_votes_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "post_poll_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_poll_votes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "post_polls"
            referencedColumns: ["post_id"]
          },
        ]
      }
      post_polls: {
        Row: {
          closes_at: string | null
          created_at: string
          is_public: boolean
          post_id: string
        }
        ComputedFields: never
        Insert: {
          closes_at?: string | null
          created_at?: string
          is_public?: boolean
          post_id: string
        }
        Update: {
          closes_at?: string | null
          created_at?: string
          is_public?: boolean
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_polls_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: true
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reactions: {
        Row: {
          created_at: string
          post_id: string
          reaction: Database["public"]["Enums"]["reaction_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          reaction: Database["public"]["Enums"]["reaction_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          reaction?: Database["public"]["Enums"]["reaction_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reports: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reason: string
          reporter_id: string
          status: Database["public"]["Enums"]["report_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reason: string
          reporter_id: string
          status?: Database["public"]["Enums"]["report_status"]
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reason?: string
          reporter_id?: string
          status?: Database["public"]["Enums"]["report_status"]
        }
        Relationships: [
          {
            foreignKeyName: "post_reports_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          accepted_answer_id: string | null
          author_id: string | null
          content: string
          created_at: string
          id: string
          image_paths: string[]
          images: string[] | null
          is_anonymous: boolean
          lecture_id: string | null
          post_type: Database["public"]["Enums"]["post_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_answer_id?: string | null
          author_id?: string | null
          content: string
          created_at?: string
          id?: string
          image_paths?: string[]
          images?: string[] | null
          is_anonymous?: boolean
          lecture_id?: string | null
          post_type?: Database["public"]["Enums"]["post_type"]
          updated_at?: string
        }
        Update: {
          accepted_answer_id?: string | null
          author_id?: string | null
          content?: string
          created_at?: string
          id?: string
          image_paths?: string[]
          images?: string[] | null
          is_anonymous?: boolean
          lecture_id?: string | null
          post_type?: Database["public"]["Enums"]["post_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "posts_accepted_answer_id_fkey"
            columns: ["accepted_answer_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_lecture_id_fkey"
            columns: ["lecture_id"]
            isOneToOne: false
            referencedRelation: "lectures"
            referencedColumns: ["id"]
          },
        ]
      }
      problem_reports: {
        Row: {
          app_version: string | null
          created_at: string
          id: string
          kind: string
          message: string
          stack: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          created_at?: string
          id?: string
          kind?: string
          message: string
          stack?: string | null
          user_id?: string
        }
        Update: {
          app_version?: string | null
          created_at?: string
          id?: string
          kind?: string
          message?: string
          stack?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_frame: string | null
          avatar_url: string | null
          banned: boolean
          bio: string | null
          card_color: string | null
          card_theme_id: string | null
          created_at: string
          dm_open: boolean
          email: string | null
          full_name: string
          hide_university_number: boolean | null
          id: string
          major: Database["public"]["Enums"]["major_code"] | null
          must_change_password: boolean
          points: number
          points_adjustment: number
          suspended_until: string | null
          terms_accepted_at: string | null
          theme: string | null
          university_number: string
          updated_at: string
          verified: boolean
          warning_count: number
          year: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_frame?: string | null
          avatar_url?: string | null
          banned?: boolean
          bio?: string | null
          card_color?: string | null
          card_theme_id?: string | null
          created_at?: string
          dm_open?: boolean
          email?: string | null
          full_name: string
          hide_university_number?: boolean | null
          id: string
          major?: Database["public"]["Enums"]["major_code"] | null
          must_change_password?: boolean
          points?: number
          points_adjustment?: number
          suspended_until?: string | null
          terms_accepted_at?: string | null
          theme?: string | null
          university_number: string
          updated_at?: string
          verified?: boolean
          warning_count?: number
          year?: number | null
        }
        Update: {
          avatar_frame?: string | null
          avatar_url?: string | null
          banned?: boolean
          bio?: string | null
          card_color?: string | null
          card_theme_id?: string | null
          created_at?: string
          dm_open?: boolean
          email?: string | null
          full_name?: string
          hide_university_number?: boolean | null
          id?: string
          major?: Database["public"]["Enums"]["major_code"] | null
          must_change_password?: boolean
          points?: number
          points_adjustment?: number
          suspended_until?: string | null
          terms_accepted_at?: string | null
          theme?: string | null
          university_number?: string
          updated_at?: string
          verified?: boolean
          warning_count?: number
          year?: number | null
        }
        Relationships: []
      }
      push_config: {
        Row: {
          id: number
          secret: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          secret?: string
        }
        Update: {
          id?: number
          secret?: string
        }
        Relationships: []
      }
      rival_history: {
        Row: {
          created_at: string
          my_pts: number
          result: string
          rival_id: string
          rival_name: string
          rival_pts: number
          user_id: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          my_pts: number
          result: string
          rival_id: string
          rival_name?: string
          rival_pts: number
          user_id: string
          week_start: string
        }
        Update: {
          created_at?: string
          my_pts?: number
          result?: string
          rival_id?: string
          rival_name?: string
          rival_pts?: number
          user_id?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "rival_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_posts: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_posts_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      subadmin_permissions: {
        Row: {
          can_courses: boolean
          can_reports: boolean
          can_suspend: boolean
          can_teachers: boolean
          can_warn: boolean
          can_words: boolean
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          can_courses?: boolean
          can_reports?: boolean
          can_suspend?: boolean
          can_teachers?: boolean
          can_warn?: boolean
          can_words?: boolean
          created_at?: string
          user_id: string
        }
        Update: {
          can_courses?: boolean
          can_reports?: boolean
          can_suspend?: boolean
          can_teachers?: boolean
          can_warn?: boolean
          can_words?: boolean
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      takeover_log: {
        Row: {
          created_at: string
          passed_id: string
          passer_id: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          passed_id: string
          passer_id: string
          week_start: string
        }
        Update: {
          created_at?: string
          passed_id?: string
          passer_id?: string
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "takeover_log_passed_id_fkey"
            columns: ["passed_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "takeover_log_passer_id_fkey"
            columns: ["passer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_course_permissions: {
        Row: {
          can_add_materials: boolean
          course_id: string
          created_at: string
          granted_by: string | null
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          can_add_materials?: boolean
          course_id: string
          created_at?: string
          granted_by?: string | null
          teacher_id: string
        }
        Update: {
          can_add_materials?: boolean
          course_id?: string
          created_at?: string
          granted_by?: string | null
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_course_permissions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_invite_attempts: {
        Row: {
          at: string
          id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          at?: string
          id?: number
          user_id: string
        }
        Update: {
          at?: string
          id?: number
          user_id?: string
        }
        Relationships: []
      }
      teacher_invite_checks: {
        Row: {
          at: string
          caller: string
          id: number
        }
        ComputedFields: never
        Insert: {
          at?: string
          caller: string
          id?: number
        }
        Update: {
          at?: string
          caller?: string
          id?: number
        }
        Relationships: []
      }
      teacher_invites: {
        Row: {
          created_at: string
          created_by: string
          expires_at: string
          id: string
          note: string | null
          revoked_at: string | null
          token_hash: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          expires_at: string
          id?: string
          note?: string | null
          revoked_at?: string | null
          token_hash: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          note?: string | null
          revoked_at?: string | null
          token_hash?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          key: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          key: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          key?: string
          unlocked_at?: string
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
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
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
      user_warnings: {
        Row: {
          created_at: string
          id: string
          issued_by: string | null
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          issued_by?: string | null
          reason: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          issued_by?: string | null
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      z_backup_profiles_points_v216: {
        Row: {
          backed_up_at: string | null
          id: string | null
          points: number | null
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          backed_up_at?: string | null
          id?: string | null
          points?: number | null
          verified?: boolean | null
        }
        Update: {
          backed_up_at?: string | null
          id?: string | null
          points?: number | null
          verified?: boolean | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _achievement_rows: {
        Args: { _u: string }
        Returns: {
          key: string
          progress: number
          target: number
        }[]
      }
      _is_teacher: { Args: { _u: string }; Returns: boolean }
      _notify: {
        Args: {
          _actor: string
          _anon?: boolean
          _body: string
          _link?: string
          _recipient: string
          _title: string
          _type: string
        }
        Returns: undefined
      }
      _poll_json: { Args: { _me: string; _post: string }; Returns: Json }
      add_mentions: {
        Args: { _source: string; _source_id: string; _user_ids: string[] }
        Returns: Json
      }
      admin_adjust_points: {
        Args: { _delta: number; _user: string }
        Returns: number
      }
      admin_ban: {
        Args: { _reason: string; _user: string }
        Returns: undefined
      }
      admin_create_teacher_invite: {
        Args: { _days?: number; _note?: string }
        Returns: string
      }
      admin_delete_user: { Args: { _user: string }; Returns: undefined }
      admin_grant_course_permission: {
        Args: { _course: string; _teacher: string }
        Returns: undefined
      }
      admin_list_course_permissions: {
        Args: { _teacher?: string }
        Returns: {
          can_add_materials: boolean
          course_id: string
          course_name: string
          created_at: string
          teacher_id: string
          teacher_name: string
        }[]
      }
      admin_list_teacher_invites: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          expires_at: string
          id: string
          note: string
          status: string
          used_at: string
          used_by: string
          used_by_name: string
        }[]
      }
      admin_revoke_course_permission: {
        Args: { _course: string; _teacher: string }
        Returns: undefined
      }
      admin_revoke_teacher_invite: { Args: { _id: string }; Returns: undefined }
      admin_set_teacher_role: { Args: { _user: string }; Returns: undefined }
      admin_set_user_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"]; _user: string }
        Returns: undefined
      }
      admin_set_verified: {
        Args: { _user: string; _verified: boolean }
        Returns: undefined
      }
      admin_set_year: {
        Args: { _user: string; _year: number }
        Returns: undefined
      }
      admin_suspend: {
        Args: { _days: number; _reason: string; _user: string }
        Returns: undefined
      }
      admin_unban: { Args: { _user: string }; Returns: undefined }
      admin_warn: { Args: { _reason: string; _user: string }; Returns: number }
      assert_not_main_admin: { Args: { _target: string }; Returns: undefined }
      award_points: {
        Args: { _delta: number; _user: string }
        Returns: undefined
      }
      block_state: { Args: { _other: string }; Returns: Json }
      calc_points: { Args: { _u: string }; Returns: number }
      can_manage_courses: { Args: { _u: string }; Returns: boolean }
      can_rate_course: {
        Args: { _course: string; _u: string }
        Returns: boolean
      }
      check_achievements: { Args: { _u: string }; Returns: undefined }
      check_teacher_invite: { Args: { _token: string }; Returns: string }
      compute_rank: {
        Args: { _points: number }
        Returns: Database["public"]["Enums"]["rank_tier"]
      }
      course_rating_summaries: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      course_rating_summary: { Args: { _course: string }; Returns: Json }
      create_comment_as: {
        Args: {
          _anonymous?: boolean
          _content: string
          _parent_id?: string
          _post_id: string
        }
        Returns: string
      }
      create_dm: { Args: { _other: string }; Returns: string }
      create_group: {
        Args: { _members: string[]; _name: string }
        Returns: string
      }
      create_post_as: {
        Args: {
          _anonymous?: boolean
          _content: string
          _images?: string[]
          _post_type?: Database["public"]["Enums"]["post_type"]
        }
        Returns: string
      }
      create_post_poll: {
        Args: {
          _close_hours: number
          _options: string[]
          _post: string
          _public: boolean
        }
        Returns: undefined
      }
      delete_conversation: {
        Args: { _conv_id: string; _user_id: string }
        Returns: undefined
      }
      dm_requests_for_closed_user: { Args: { _u: string }; Returns: undefined }
      dq_answer: { Args: { _choice: number; _question: string }; Returns: Json }
      dq_award: { Args: { _delta: number; _u: string }; Returns: undefined }
      dq_my_prefs: { Args: Record<PropertyKey, never>; Returns: Json }
      dq_points_for: { Args: { _track: string }; Returns: number }
      dq_set_prefs: {
        Args: { _level: number; _subjects: string[] }
        Returns: undefined
      }
      dq_state: { Args: { _day: string; _u: string }; Returns: Json }
      dq_streak_counts_wrong: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      dq_today: { Args: Record<PropertyKey, never>; Returns: Json }
      dq_today_khartoum: { Args: Record<PropertyKey, never>; Returns: string }
      dq_track: { Args: { _u: string }; Returns: string }
      get_anonymous_authors: {
        Args: { _ids: string[]; _type: string }
        Returns: {
          author_id: string
          avatar_url: string
          content_id: string
          full_name: string
          university_number: string
        }[]
      }
      get_conversation_unread_counts: {
        Args: { _user_id: string }
        Returns: {
          conversation_id: string
          unread_count: number
        }[]
      }
      get_courses_with_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          files_count: number
          id: string
          links_count: number
          major: string
          name: string
          semester: number
          teacher_name: string
          year: number
        }[]
      }
      get_daily_posts: {
        Args: { since: string }
        Returns: {
          count: number
          day: string
        }[]
      }
      get_daily_user_registrations: {
        Args: { since: string }
        Returns: {
          count: number
          day: string
        }[]
      }
      get_leaderboard_profiles: {
        Args: {
          _major?: Database["public"]["Enums"]["major_code"]
          _year?: number
        }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          major: Database["public"]["Enums"]["major_code"]
          points: number
          university_number: string
          verified: boolean
          year: number
        }[]
      }
      get_mentions: {
        Args: { _source: string; _source_id: string }
        Returns: {
          full_name: string
          user_id: string
        }[]
      }
      get_message_reports_admin: {
        Args: Record<PropertyKey, never>
        Returns: {
          conversation_id: string
          created_at: string
          id: string
          message_content: string
          message_id: string
          note: string
          reason: string
          reported_name: string
          reported_user_id: string
          reporter_id: string
          reporter_name: string
          status: string
        }[]
      }
      get_my_teacher_courses: {
        Args: Record<PropertyKey, never>
        Returns: {
          course_id: string
          course_name: string
        }[]
      }
      get_poll_voters: {
        Args: { _post: string }
        Returns: {
          avatar_url: string
          full_name: string
          option_id: string
          user_id: string
        }[]
      }
      get_post_polls: { Args: { _ids: string[] }; Returns: Json[] }
      get_public_cosmetics: {
        Args: { _ids: string[] }
        Returns: {
          avatar_frame: string
          id: string
        }[]
      }
      get_public_profiles: {
        Args: { _ids: string[] }
        Returns: {
          avatar_url: string
          bio: string
          full_name: string
          id: string
          major: Database["public"]["Enums"]["major_code"]
          points: number
          university_number: string
          verified: boolean
          year: number
        }[]
      }
      get_recent_admin_activity: {
        Args: Record<PropertyKey, never>
        Returns: {
          activity_type: string
          created_at: string
          description: string
          id: string
          user_name: string
        }[]
      }
      get_teacher_ids: { Args: { _ids: string[] }; Returns: string[] }
      get_unread_message_count: { Args: { _user_id: string }; Returns: number }
      guardian_can_act_on: { Args: { _target: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_subadmin_permission: {
        Args: { _permission: string; _user_id: string }
        Returns: boolean
      }
      hidden_univ_ids: { Args: { _ids: string[] }; Returns: Json }
      is_anonymous_owner: {
        Args: { _id: string; _type: string; _user: string }
        Returns: boolean
      }
      is_conversation_member: {
        Args: { _conv: string; _user: string }
        Returns: boolean
      }
      is_main_admin: { Args: { _user_id: string }; Returns: boolean }
      league_state: { Args: Record<PropertyKey, never>; Returns: Json }
      leave_conversation: {
        Args: { _conv_id: string; _user_id: string }
        Returns: undefined
      }
      main_admin_id: { Args: Record<PropertyKey, never>; Returns: string }
      major_cup_freeze: {
        Args: { _week: string }
        Returns: {
          avg: number
          created_at: string
          pool: number
          week_start: string
          winner: Database["public"]["Enums"]["major_code"] | null
        }
        SetofOptions: {
          from: "*"
          to: "major_cups"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      major_league: { Args: { _week: string }; Returns: Json }
      mark_conversation_read: {
        Args: { _conv_id: string; _user_id: string }
        Returns: undefined
      }
      my_achievements: { Args: Record<PropertyKey, never>; Returns: Json }
      my_staff_caps: { Args: Record<PropertyKey, never>; Returns: Json }
      nexus_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      public_card_theme: { Args: { _id: string }; Returns: string }
      purge_old_notifications: { Args: { keep_days?: number }; Returns: number }
      rate_course: { Args: { _course: string; _rating: number }; Returns: Json }
      redeem_teacher_invite: { Args: { _token: string }; Returns: Json }
      refresh_points: { Args: { _u: string }; Returns: undefined }
      reported_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          full_name: string
          message_report_count: number
          post_report_count: number
          user_id: string
        }[]
      }
      resolve_login_email: { Args: { _number: string }; Returns: string }
      rival_freeze: { Args: { _u: string; _week: string }; Returns: undefined }
      rival_history_list: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          my_pts: number
          result: string
          rival_id: string
          rival_name: string
          rival_pts: number
          user_id: string
          week_start: string
        }[]
        SetofOptions: {
          from: "*"
          to: "rival_history"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      rival_of: { Args: { _u: string }; Returns: Json }
      rival_state: { Args: Record<PropertyKey, never>; Returns: Json }
      search_mention_candidates: {
        Args: { _limit?: number; _q: string }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          is_teacher: boolean
        }[]
      }
      search_public_profiles: {
        Args: { _q: string }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          university_number: string
        }[]
      }
      set_avatar_frame: { Args: { _frame: string }; Returns: undefined }
      set_terms_accepted: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      share_lecture_as_post: {
        Args: { _content: string; _lecture_id: string }
        Returns: string
      }
      teacher_can_add: { Args: { _course: string }; Returns: boolean }
      toggle_pinned_card_participation: {
        Args: { p_user_id: string }
        Returns: Json
      }
      univ_number_exists: { Args: { _q: string }; Returns: boolean }
      user_has_reports: { Args: { _target: string }; Returns: boolean }
      vote_on_poll: {
        Args: { p_option_id: string; p_user_id: string }
        Returns: Json
      }
      vote_post_poll: {
        Args: { _option: string; _post: string }
        Returns: Json
      }
      weekly_user_points: {
        Args: { _u: string; _week: string }
        Returns: number
      }
      wk_current: { Args: Record<PropertyKey, never>; Returns: string }
      wk_hi: { Args: { _week: string }; Returns: string }
      wk_is_staff: { Args: { _u: string }; Returns: boolean }
      wk_lo: { Args: { _week: string }; Returns: string }
      wk_start: { Args: { _d: string }; Returns: string }
    }
    Enums: {
      app_role: "student" | "teacher" | "admin" | "sub_admin"
      major_code: "it" | "is" | "se"
      post_type: "general" | "question"
      rank_tier: "bronze" | "silver" | "gold" | "platinum" | "diamond"
      reaction_type: "like" | "love" | "haha" | "wow" | "sad"
      report_status: "pending" | "confirmed" | "dismissed"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["student", "teacher", "admin", "sub_admin"],
      major_code: ["it", "is", "se"],
      post_type: ["general", "question"],
      rank_tier: ["bronze", "silver", "gold", "platinum", "diamond"],
      reaction_type: ["like", "love", "haha", "wow", "sad"],
      report_status: ["pending", "confirmed", "dismissed"],
    },
  },
} as const
