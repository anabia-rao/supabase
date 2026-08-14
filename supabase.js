import {createClient} from '@supabase/supabase-js'

const supabaseUrl = 'https://imhcdckfpoaqhmlggpkk.supabase.co'                                                                                                              
const supabaseKey = 'sb_publishable_MThdmivMZrRTJCJ4gzNJag_ccVKyMdb'
 const mysupabase = createClient(supabaseUrl, supabaseKey);
 export {mysupabase};