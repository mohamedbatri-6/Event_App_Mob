import { supabase } from "@/data/supabaseClient";

export type EventItem = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  event_date: string;
  created_by: string | null;
  created_at: string;
};

// GET ALL EVENTS
export async function getEvents(): Promise<EventItem[]> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// GET EVENTS CREATED BY ONE USER
export async function getEventsByUser(userId: string): Promise<EventItem[]> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("created_by", userId)
    .order("event_date", { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// GET ONE EVENT
export async function getEventById(id: string): Promise<EventItem> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// CREATE EVENT
export async function createEvent(event: any) {
  const { error } = await supabase.from("events").insert([event]);
  if (error) throw new Error(error.message);
}

// UPDATE EVENT
export async function updateEvent(id: string, event: any) {
  const { error } = await supabase
    .from("events")
    .update(event)
    .eq("id", id);

  if (error) throw new Error(error.message);
}

// DELETE EVENT (VERSION SIMPLE ET FIABLE)
export async function deleteEvent(id: string) {
  const session = await supabase.auth.getSession();
  const userId = session.data.session?.user.id;

  if (!userId) {
    throw new Error("Utilisateur non connecté.");
  }

  // 🔥 1. supprimer les inscriptions liées
  const { error: regError } = await supabase
    .from("registrations")
    .delete()
    .eq("event_id", id);

  if (regError) {
    throw new Error(regError.message);
  }

  //  2. supprimer l'événement (SEULEMENT si owner)
  const { error } = await supabase
    .from("events")
    .delete()
    .eq("id", id)
    .eq("created_by", userId);

  if (error) {
    throw new Error(error.message);
  }
}

// CHECK IF USER IS REGISTERED TO AN EVENT
export async function isUserRegistered(
  userId: string,
  eventId: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from("registrations")
    .select("id")
    .eq("user_id", userId)
    .eq("event_id", eventId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return !!data;
}

// REGISTER USER TO AN EVENT
export async function registerToEvent(userId: string, eventId: string) {
  const { error } = await supabase
    .from("registrations")
    .insert([{ user_id: userId, event_id: eventId }]);

  if (error) throw new Error(error.message);
}

// CANCEL EVENT REGISTRATION
export async function cancelRegistration(userId: string, eventId: string) {
  const { error } = await supabase
    .from("registrations")
    .delete()
    .eq("user_id", userId)
    .eq("event_id", eventId);

  if (error) throw new Error(error.message);
}
