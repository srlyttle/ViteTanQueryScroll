// Mock customer data generator

export interface Customer {
  id: number
  name: string
  email: string
  phone: string
  company: string
  city: string
  joinDate: string
}

export interface FetchCustomersResponse {
  data: Customer[]
  nextCursor?: number
  hasNextPage: boolean
}

export interface FetchCustomersParams {
  pageParam?: number
}

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle'
]

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor',
  'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris', 'Sanchez',
  'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King',
  'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams'
]

const companies = [
  'TechCorp', 'InnovateLabs', 'Digital Solutions', 'Cloud Systems', 'Data Analytics Inc',
  'Web Services Co', 'Software Solutions', 'Tech Innovations', 'Digital Dynamics', 'Cloud Computing',
  'Future Tech', 'Smart Systems', 'NextGen Solutions', 'Advanced Technologies', 'Modern Software',
  'Enterprise Solutions', 'Global Tech', 'Innovation Hub', 'Tech Partners', 'Digital Works'
]

const cities = [
  'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio',
  'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'San Francisco', 'Columbus',
  'Fort Worth', 'Charlotte', 'Seattle', 'Denver', 'Washington', 'Boston'
]

const generateCustomer = (id: number): Customer => {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${companies[Math.floor(Math.random() * companies.length)].toLowerCase().replace(/\s+/g, '')}.com`
  const phone = `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
  const city = cities[Math.floor(Math.random() * cities.length)]
  
  return {
    id,
    name: `${firstName} ${lastName}`,
    email,
    phone,
    company: companies[Math.floor(Math.random() * companies.length)],
    city,
    joinDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0]
  }
}

// Simulate API delay
const delay = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms))

export const fetchCustomers = async ({ pageParam = 0 }: FetchCustomersParams): Promise<FetchCustomersResponse> => {
  // Simulate network delay
  await delay(800)
  
  const pageSize = 20
  const startId = pageParam * pageSize + 1
  const customers: Customer[] = []
  
  for (let i = 0; i < pageSize; i++) {
    customers.push(generateCustomer(startId + i))
  }
  
  // Simulate that we have 200 total customers
  const hasNextPage = startId + pageSize <= 200
  
  return {
    data: customers,
    nextCursor: hasNextPage ? pageParam + 1 : undefined,
    hasNextPage
  }
}

