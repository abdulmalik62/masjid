import { createClient } from '@supabase/supabase-js';

const supabaseUrl ="https://dwdjxdzvrqihjepyryjs.supabase.co";
const supabaseAnonKey = "sb_publishable_7MtN_S3akOHaMXAETFLC5Q_UyfQfXJo";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
