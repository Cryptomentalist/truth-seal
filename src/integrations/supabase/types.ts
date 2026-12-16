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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      discount_codes: {
        Row: {
          active: boolean
          amount_off: number | null
          code: string
          created_at: string
          description: string | null
          expires_at: string | null
          free_shipping: boolean
          id: string
          max_redemptions: number | null
          min_subtotal: number
          percent_off: number | null
          starts_at: string | null
          times_redeemed: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount_off?: number | null
          code: string
          created_at?: string
          description?: string | null
          expires_at?: string | null
          free_shipping?: boolean
          id?: string
          max_redemptions?: number | null
          min_subtotal?: number
          percent_off?: number | null
          starts_at?: string | null
          times_redeemed?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          amount_off?: number | null
          code?: string
          created_at?: string
          description?: string | null
          expires_at?: string | null
          free_shipping?: boolean
          id?: string
          max_redemptions?: number | null
          min_subtotal?: number
          percent_off?: number | null
          starts_at?: string | null
          times_redeemed?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      gawa_applications: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          decided_at: string | null
          id: string
          lang: string
          member_no: string | null
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          decided_at?: string | null
          id?: string
          lang?: string
          member_no?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          decided_at?: string | null
          id?: string
          lang?: string
          member_no?: string | null
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          audience: string | null
          confirm_token: string | null
          confirmed_at: string | null
          created_at: string
          email: string
          id: string
          idempotency_key: string
          kind: string
          lang: string
          message: string | null
          name: string
          newsletter: boolean
          notified_at: string | null
          notify_error: string | null
          phone: string | null
          role: string | null
          service: string | null
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          confirm_token?: string | null
          confirmed_at?: string | null
          created_at?: string
          email: string
          id?: string
          idempotency_key: string
          kind: string
          lang?: string
          message?: string | null
          name: string
          newsletter?: boolean
          notified_at?: string | null
          notify_error?: string | null
          phone?: string | null
          role?: string | null
          service?: string | null
        }
        Update: {
          audience?: string | null
          confirm_token?: string | null
          confirmed_at?: string | null
          created_at?: string
          email?: string
          id?: string
          idempotency_key?: string
          kind?: string
          lang?: string
          message?: string | null
          name?: string
          newsletter?: boolean
          notified_at?: string | null
          notify_error?: string | null
          phone?: string | null
          role?: string | null
          service?: string | null
        }
        Relationships: []
      }
      invoices: {
        Row: {
          access_token: string
          created_at: string
          currency: string
          email_error: string | null
          email_sent_at: string | null
          id: string
          issued_at: string
          kind: string
          number: string
          order_id: string | null
          pdf_path: string | null
          period_end: string | null
          period_start: string | null
          stripe_invoice_id: string | null
          total: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          currency?: string
          email_error?: string | null
          email_sent_at?: string | null
          id?: string
          issued_at?: string
          kind?: string
          number: string
          order_id?: string | null
          pdf_path?: string | null
          period_end?: string | null
          period_start?: string | null
          stripe_invoice_id?: string | null
          total: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string
          currency?: string
          email_error?: string | null
          email_sent_at?: string | null
          id?: string
          issued_at?: string
          kind?: string
          number?: string
          order_id?: string | null
          pdf_path?: string | null
          period_end?: string | null
          period_start?: string | null
          stripe_invoice_id?: string | null
          total?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "shop_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      puzzle_briefs: {
        Row: {
          about: string | null
          city: string | null
          color_pref: string | null
          consent_publish: boolean
          created_at: string
          email: string
          full_name: string
          headline: string | null
          id: string
          interests: string[]
          lang: string
          links: string | null
          looking_for: string | null
          order_no: string | null
          skills: string | null
          style_pref: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          about?: string | null
          city?: string | null
          color_pref?: string | null
          consent_publish?: boolean
          created_at?: string
          email: string
          full_name: string
          headline?: string | null
          id?: string
          interests?: string[]
          lang?: string
          links?: string | null
          looking_for?: string | null
          order_no?: string | null
          skills?: string | null
          style_pref?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          about?: string | null
          city?: string | null
          color_pref?: string | null
          consent_publish?: boolean
          created_at?: string
          email?: string
          full_name?: string
          headline?: string | null
          id?: string
          interests?: string[]
          lang?: string
          links?: string | null
          looking_for?: string | null
          order_no?: string | null
          skills?: string | null
          style_pref?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      shop_category_settings: {
        Row: {
          cat: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          cat: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          cat?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      shop_orders: {
        Row: {
          city: string | null
          company_name: string | null
          confirmation_email_sent_at: string | null
          consent_at: string | null
          consent_digital: boolean
          consent_ip: string | null
          consent_news: boolean
          consent_privacy: boolean
          consent_rules: boolean
          consent_user_agent: string | null
          consent_version: string | null
          country_code: string
          created_at: string
          currency: string
          discount: number
          discount_code: string | null
          email: string
          id: string
          items: NonNullable<Json>
          lang: string
          name: string
          order_no: string
          paid_at: string | null
          payment_method: string | null
          phone: string | null
          printful_confirmed_at: string | null
          printful_error: string | null
          printful_order_id: string | null
          printful_status: string | null
          shipping: number
          shipping_method: string | null
          status: string
          street: string | null
          stripe_session_id: string | null
          subtotal: number
          tax_id: string | null
          total: number
          tracking_number: string | null
          tracking_url: string | null
          updated_at: string
          user_id: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          company_name?: string | null
          confirmation_email_sent_at?: string | null
          consent_at?: string | null
          consent_digital?: boolean
          consent_ip?: string | null
          consent_news?: boolean
          consent_privacy?: boolean
          consent_rules?: boolean
          consent_user_agent?: string | null
          consent_version?: string | null
          country_code?: string
          created_at?: string
          currency?: string
          discount?: number
          discount_code?: string | null
          email: string
          id?: string
          items: NonNullable<Json>
          lang?: string
          name: string
          order_no: string
          paid_at?: string | null
          payment_method?: string | null
          phone?: string | null
          printful_confirmed_at?: string | null
          printful_error?: string | null
          printful_order_id?: string | null
          printful_status?: string | null
          shipping?: number
          shipping_method?: string | null
          status?: string
          street?: string | null
          stripe_session_id?: string | null
          subtotal: number
          tax_id?: string | null
          total: number
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string
          user_id?: string | null
          zip?: string | null
        }
        Update: {
          city?: string | null
          company_name?: string | null
          confirmation_email_sent_at?: string | null
          consent_at?: string | null
          consent_digital?: boolean
          consent_ip?: string | null
          consent_news?: boolean
          consent_privacy?: boolean
          consent_rules?: boolean
          consent_user_agent?: string | null
          consent_version?: string | null
          country_code?: string
          created_at?: string
          currency?: string
          discount?: number
          discount_code?: string | null
          email?: string
          id?: string
          items?: NonNullable<Json>
          lang?: string
          name?: string
          order_no?: string
          paid_at?: string | null
          payment_method?: string | null
          phone?: string | null
          printful_confirmed_at?: string | null
          printful_error?: string | null
          printful_order_id?: string | null
          printful_status?: string | null
          shipping?: number
          shipping_method?: string | null
          status?: string
          street?: string | null
          stripe_session_id?: string | null
          subtotal?: number
          tax_id?: string | null
          total?: number
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string
          user_id?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      shop_product_settings: {
        Row: {
          price: number | null
          product_id: string
          sold_out: boolean
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          price?: number | null
          product_id: string
          sold_out?: boolean
          updated_at?: string
          visible?: boolean
        }
        Update: {
          price?: number | null
          product_id?: string
          sold_out?: boolean
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_public_shop_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      next_invoice_number: { Args: Record<PropertyKey, never>; Returns: string }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      redeem_discount_code: { Args: { _code: string }; Returns: undefined }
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
