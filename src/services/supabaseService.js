import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Save Contact Form Data
export const saveContactSubmission = async (contactData) => {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .insert([
        {
          name: contactData.name,
          email: contactData.email,
          subject: contactData.subject,
          message: contactData.message,
          submitted_at: new Date().toISOString()
        }
      ])

    if (error) {
      console.error('Error saving contact:', error)
      return { success: false, error: error.message }
    }

    console.log('Contact saved successfully:', data)
    return { success: true, data }
  } catch (err) {
    console.error('Unexpected error:', err)
    return { success: false, error: err.message }
  }
}

// Save Inquiry Data
export const saveInquirySubmission = async (inquiryData, productName, productPrice) => {
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert([
        {
          name: inquiryData.name,
          email: inquiryData.email,
          phone: inquiryData.phone,
          product_name: productName,
          product_price: productPrice,
          quantity: inquiryData.quantity,
          total_price: productPrice * inquiryData.quantity,
          message: inquiryData.message,
          submitted_at: new Date().toISOString()
        }
      ])

    if (error) {
      console.error('Error saving inquiry:', error)
      return { success: false, error: error.message }
    }

    console.log('Inquiry saved successfully:', data)
    return { success: true, data }
  } catch (err) {
    console.error('Unexpected error:', err)
    return { success: false, error: err.message }
  }
}

// Fetch all contacts (for admin)
export const getContacts = async () => {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('submitted_at', { ascending: false })

    if (error) throw error
    return { success: true, data }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

// Fetch all inquiries (for admin)
export const getInquiries = async () => {
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('submitted_at', { ascending: false })

    if (error) throw error
    return { success: true, data }
  } catch (err) {
    return { success: false, error: err.message }
  }
}
