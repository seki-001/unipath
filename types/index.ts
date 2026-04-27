export interface University {
  id: string
  name: string
  slug: string
  country: string
  city: string | null
  tuition_min: number | null
  tuition_max: number | null
  application_fee: number | null
  language: string | null
  programs: string[] | null
  website: string | null
  application_link: string | null
  intake_dates: string | null
  description: string | null
  ranking: number | null
  featured: boolean
  created_at: string
  updated_at: string
}

export interface Scholarship {
  id: string
  name: string
  slug: string
  country: string
  university: string | null
  funding_type: string | null
  eligibility: string | null
  deadline: string | null
  application_link: string | null
  target_students: string | null
  description: string | null
  amount: string | null
  featured: boolean
  created_at: string
}

export interface Country {
  id: string
  name: string
  slug: string
  flag_code: string | null
  avg_tuition_min: number | null
  avg_tuition_max: number | null
  cost_of_living: string | null
  language: string | null
  visa_info: string | null
  description: string | null
  university_count: number
  scholarship_count: number
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  readingTime: number
  category: string
  tags: string[]
}

export interface UniversityFilters {
  search: string
  countries: string[]
  tuitionRange: 'free' | 'budget' | 'standard' | null
  languages: string[]
  programs: string[]
}

export interface ScholarshipFilters {
  search: string
  countries: string[]
  targetStudents: string[]
  deadlineMonth: string | null
}
