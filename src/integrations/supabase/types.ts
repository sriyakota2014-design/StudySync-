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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      curriculum_files: {
        Row: {
          created_at: string
          id: string
          mime: string
          name: string
          path: string
          size: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          mime?: string
          name?: string
          path?: string
          size?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mime?: string
          name?: string
          path?: string
          size?: number
          user_id?: string
        }
        Relationships: []
      }
      flashcards: {
        Row: {
          back: string
          box: number
          created_at: string
          due_on: string
          favorite: boolean
          front: string
          id: string
          lesson_id: string | null
          mastered: boolean
          source: string
          subject: string
          user_id: string
        }
        Insert: {
          back: string
          box?: number
          created_at?: string
          due_on?: string
          favorite?: boolean
          front: string
          id?: string
          lesson_id?: string | null
          mastered?: boolean
          source?: string
          subject: string
          user_id: string
        }
        Update: {
          back?: string
          box?: number
          created_at?: string
          due_on?: string
          favorite?: boolean
          front?: string
          id?: string
          lesson_id?: string | null
          mastered?: boolean
          source?: string
          subject?: string
          user_id?: string
        }
        Relationships: []
      }
      homework: {
        Row: {
          created_at: string
          done: boolean
          due: string
          id: string
          notes: string
          priority: string
          subject: string
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          done?: boolean
          due: string
          id?: string
          notes?: string
          priority?: string
          subject: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          done?: boolean
          due?: string
          id?: string
          notes?: string
          priority?: string
          subject?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          lesson_title: string
          score: number | null
          stage: string
          subject: string
          total: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          lesson_title?: string
          score?: number | null
          stage?: string
          subject: string
          total?: number | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          lesson_title?: string
          score?: number | null
          stage?: string
          subject?: string
          total?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mochi_purchases: {
        Row: {
          created_at: string
          id: string
          item_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          coins: number
          created_at: string
          curriculum: string
          email: string | null
          full_name: string
          grade: string
          id: string
          last_active_on: string | null
          mochi_equipped: Json
          mode: string
          notifications: boolean
          onboarded: boolean
          schedule: Json
          streak: number
          theme: string
          tutor: string
          updated_at: string
          username: string | null
          xp: number
        }
        Insert: {
          coins?: number
          created_at?: string
          curriculum?: string
          email?: string | null
          full_name?: string
          grade?: string
          id: string
          last_active_on?: string | null
          mochi_equipped?: Json
          mode?: string
          notifications?: boolean
          onboarded?: boolean
          schedule?: Json
          streak?: number
          theme?: string
          tutor?: string
          updated_at?: string
          username?: string | null
          xp?: number
        }
        Update: {
          coins?: number
          created_at?: string
          curriculum?: string
          email?: string | null
          full_name?: string
          grade?: string
          id?: string
          last_active_on?: string | null
          mochi_equipped?: Json
          mode?: string
          notifications?: boolean
          onboarded?: boolean
          schedule?: Json
          streak?: number
          theme?: string
          tutor?: string
          updated_at?: string
          username?: string | null
          xp?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    ? DefaultSchema[DefaultSchemaEnumNameOrOptions]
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
    Enums: {},
  },
} as const
