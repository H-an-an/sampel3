"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Code,
  Palette,
  Smartphone,
  BarChart3,
  PenTool,
  Camera,
  Database,
  Megaphone,
  FileText,
  Clock,
  Star,
  Search,
} from "lucide-react"

interface ContractTemplate {
  id: string
  name: string
  category: string
  icon: any
  description: string
  duration: string
  paymentStructure: string
  complexity: "Simple" | "Moderate" | "Complex"
  popularity: number
  workScope: string
  deliverables: string[]
  milestones: string[]
  additionalTerms: string
  suggestedRate: string
  tags: string[]
}

const contractTemplates: ContractTemplate[] = [
  {
    id: "web-development",
    name: "Web Development Project",
    category: "Development",
    icon: Code,
    description: "Full-stack web application development with modern technologies",
    duration: "2-4 months",
    paymentStructure: "Milestone-based",
    complexity: "Moderate",
    popularity: 95,
    workScope: `Develop a modern, responsive web application using React.js, Node.js, and MongoDB. The application will include user authentication, data management, and real-time features.

Key Requirements:
• Frontend development using React.js with TypeScript
• Backend API development using Node.js and Express
• Database design and implementation with MongoDB
• User authentication and authorization
• Responsive design for mobile and desktop
• Testing and deployment`,
    deliverables: [
      "Project setup and architecture documentation",
      "Database schema and API documentation",
      "Frontend user interface implementation",
      "Backend API development",
      "User authentication system",
      "Testing suite and documentation",
      "Deployment and production setup",
      "Source code and documentation handover",
    ],
    milestones: [
      "Project kickoff and requirements analysis (Week 1)",
      "Database design and backend setup (Week 2-3)",
      "Frontend development Phase 1 (Week 4-6)",
      "API integration and testing (Week 7-8)",
      "Final testing and deployment (Week 9-10)",
      "Documentation and handover (Week 11-12)",
    ],
    additionalTerms: `• All source code will be delivered with proper documentation
• Client will provide necessary assets and content
• Two rounds of revisions included in each milestone
• Additional features beyond scope will be quoted separately
• 30-day warranty period for bug fixes included`,
    suggestedRate: "45,000 - 80,000 ETB",
    tags: ["React", "Node.js", "MongoDB", "Full-stack", "API", "Database"],
  },
  {
    id: "mobile-app",
    name: "Mobile App Development",
    category: "Development",
    icon: Smartphone,
    description: "Cross-platform mobile application development for iOS and Android",
    duration: "3-5 months",
    paymentStructure: "Milestone-based",
    complexity: "Complex",
    popularity: 88,
    workScope: `Develop a cross-platform mobile application using React Native or Flutter. The app will include native features, offline capabilities, and integration with backend services.

Key Requirements:
• Cross-platform mobile app development
• Native device feature integration (camera, GPS, push notifications)
• Offline data synchronization
• Backend API integration
• App store submission and approval
• Performance optimization`,
    deliverables: [
      "App architecture and technical specification",
      "UI/UX design implementation",
      "Core functionality development",
      "Backend integration and API setup",
      "Testing on multiple devices",
      "App store submission materials",
      "Production app deployment",
      "User manual and technical documentation",
    ],
    milestones: [
      "Project planning and design approval (Week 1-2)",
      "Core app structure and navigation (Week 3-5)",
      "Feature implementation Phase 1 (Week 6-9)",
      "Backend integration and testing (Week 10-12)",
      "App store preparation and submission (Week 13-15)",
      "Launch support and final delivery (Week 16-18)",
    ],
    additionalTerms: `• App store submission fees not included
• Client responsible for app store developer accounts
• Source code ownership transfers upon final payment
• 60-day post-launch support included
• Additional platforms (web version) quoted separately`,
    suggestedRate: "60,000 - 120,000 ETB",
    tags: ["React Native", "Flutter", "iOS", "Android", "Mobile", "Cross-platform"],
  },
  {
    id: "ui-ux-design",
    name: "UI/UX Design Project",
    category: "Design",
    icon: Palette,
    description: "Complete user interface and experience design for digital products",
    duration: "1-2 months",
    paymentStructure: "Phase-based",
    complexity: "Moderate",
    popularity: 92,
    workScope: `Create comprehensive UI/UX design for a digital product including user research, wireframing, prototyping, and final design delivery.

Key Requirements:
• User research and persona development
• Information architecture and user flows
• Wireframing and low-fidelity prototypes
• High-fidelity UI design
• Interactive prototypes
• Design system creation
• Handoff documentation for developers`,
    deliverables: [
      "User research report and personas",
      "Information architecture and site map",
      "Wireframes and user flow diagrams",
      "High-fidelity UI designs",
      "Interactive prototype",
      "Design system and style guide",
      "Developer handoff documentation",
      "Design files and assets",
    ],
    milestones: [
      "Discovery and research phase (Week 1-2)",
      "Wireframing and information architecture (Week 3-4)",
      "UI design and visual identity (Week 5-6)",
      "Prototyping and testing (Week 7)",
      "Final designs and handoff (Week 8)",
    ],
    additionalTerms: `• Up to 3 rounds of revisions per milestone
• Client provides brand guidelines and content
• Design files delivered in Figma/Adobe XD format
• Commercial usage rights included
• Additional design variations quoted separately`,
    suggestedRate: "25,000 - 50,000 ETB",
    tags: ["UI/UX", "Figma", "Prototyping", "User Research", "Design System"],
  },
  {
    id: "data-analysis",
    name: "Data Analysis & Visualization",
    category: "Analytics",
    icon: BarChart3,
    description: "Comprehensive data analysis with interactive dashboards and insights",
    duration: "1-3 months",
    paymentStructure: "Deliverable-based",
    complexity: "Moderate",
    popularity: 78,
    workScope: `Perform comprehensive data analysis and create interactive visualizations to derive actionable business insights.

Key Requirements:
• Data collection and cleaning
• Statistical analysis and modeling
• Interactive dashboard creation
• Report generation and insights
• Data visualization best practices
• Presentation of findings`,
    deliverables: [
      "Data audit and cleaning report",
      "Statistical analysis documentation",
      "Interactive dashboard (Power BI/Tableau)",
      "Executive summary report",
      "Data visualization charts and graphs",
      "Recommendations and action items",
      "Training session for dashboard usage",
      "Raw data and analysis files",
    ],
    milestones: [
      "Data collection and initial analysis (Week 1-2)",
      "Statistical modeling and insights (Week 3-4)",
      "Dashboard development (Week 5-6)",
      "Report creation and presentation (Week 7-8)",
    ],
    additionalTerms: `• Client provides access to data sources
• Additional data sources integration quoted separately
• Dashboard hosting setup assistance included
• 30-day support for dashboard questions
• Data confidentiality agreement included`,
    suggestedRate: "20,000 - 45,000 ETB",
    tags: ["Data Analysis", "Python", "R", "Power BI", "Tableau", "Statistics"],
  },
  {
    id: "content-writing",
    name: "Content Writing & Copywriting",
    category: "Content",
    icon: PenTool,
    description: "Professional content creation for websites, blogs, and marketing materials",
    duration: "2-6 weeks",
    paymentStructure: "Per deliverable",
    complexity: "Simple",
    popularity: 85,
    workScope: `Create high-quality, engaging content for various digital platforms including websites, blogs, social media, and marketing materials.

Key Requirements:
• SEO-optimized content creation
• Brand voice and tone consistency
• Research and fact-checking
• Content strategy development
• Proofreading and editing
• Content calendar creation`,
    deliverables: [
      "Content strategy document",
      "Website copy (10-15 pages)",
      "Blog articles (5-10 pieces)",
      "Social media content calendar",
      "Email marketing templates",
      "Product descriptions",
      "SEO keyword research report",
      "Style guide and brand voice document",
    ],
    milestones: [
      "Content strategy and planning (Week 1)",
      "Website copy creation (Week 2-3)",
      "Blog articles and social content (Week 4-5)",
      "Review, editing, and final delivery (Week 6)",
    ],
    additionalTerms: `• Two rounds of revisions per deliverable
• Client provides brand guidelines and reference materials
• SEO optimization included in all content
• Content ownership transfers upon payment
• Rush delivery available for additional fee`,
    suggestedRate: "15,000 - 35,000 ETB",
    tags: ["Content Writing", "SEO", "Copywriting", "Blog", "Social Media"],
  },
  {
    id: "photography",
    name: "Professional Photography",
    category: "Creative",
    icon: Camera,
    description: "Professional photography services for events, products, or portraits",
    duration: "1-4 weeks",
    paymentStructure: "Package-based",
    complexity: "Simple",
    popularity: 72,
    workScope: `Provide professional photography services including planning, shooting, and post-processing for various needs.

Key Requirements:
• Pre-shoot consultation and planning
• Professional photography session
• Photo selection and curation
• Post-processing and editing
• High-resolution image delivery
• Usage rights documentation`,
    deliverables: [
      "Pre-shoot consultation and shot list",
      "Professional photography session",
      "Photo selection and curation",
      "Edited high-resolution images (50-100)",
      "Web-optimized versions",
      "Contact sheets and proof gallery",
      "Usage rights documentation",
      "Backup files and raw images (optional)",
    ],
    milestones: [
      "Consultation and planning (Week 1)",
      "Photography session (Week 2)",
      "Editing and post-processing (Week 3)",
      "Final delivery and review (Week 4)",
    ],
    additionalTerms: `• Travel expenses for locations outside city limits
• Additional editing beyond standard included
• Rush delivery available for additional fee
• Commercial usage rights included
• Raw files available for additional fee`,
    suggestedRate: "10,000 - 30,000 ETB",
    tags: ["Photography", "Photo Editing", "Portrait", "Event", "Product"],
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing Campaign",
    category: "Marketing",
    icon: Megaphone,
    description: "Comprehensive digital marketing strategy and campaign execution",
    duration: "2-6 months",
    paymentStructure: "Monthly retainer",
    complexity: "Complex",
    popularity: 89,
    workScope: `Develop and execute a comprehensive digital marketing strategy across multiple channels to increase brand awareness and drive conversions.

Key Requirements:
• Marketing strategy development
• Social media management
• Content creation and curation
• Paid advertising campaigns (Google Ads, Facebook Ads)
• Email marketing campaigns
• Analytics and performance reporting`,
    deliverables: [
      "Digital marketing strategy document",
      "Social media content calendar",
      "Ad campaign setup and management",
      "Email marketing sequences",
      "Landing page optimization",
      "Monthly performance reports",
      "Competitor analysis report",
      "ROI analysis and recommendations",
    ],
    milestones: [
      "Strategy development and setup (Month 1)",
      "Campaign launch and optimization (Month 2)",
      "Performance analysis and adjustments (Month 3)",
      "Scale and expand successful campaigns (Month 4+)",
    ],
    additionalTerms: `• Ad spend budget managed separately
• Monthly strategy review meetings included
• Access to marketing tools and platforms required
• Performance guarantees based on agreed KPIs
• Campaign assets ownership transfers to client`,
    suggestedRate: "25,000 - 60,000 ETB/month",
    tags: ["Digital Marketing", "Social Media", "Google Ads", "Facebook Ads", "SEO"],
  },
  {
    id: "database-design",
    name: "Database Design & Development",
    category: "Development",
    icon: Database,
    description: "Professional database architecture, design, and optimization",
    duration: "1-2 months",
    paymentStructure: "Milestone-based",
    complexity: "Complex",
    popularity: 65,
    workScope: `Design and implement a robust, scalable database solution with proper architecture, optimization, and security measures.

Key Requirements:
• Database requirements analysis
• Entity relationship design
• Database schema creation
• Performance optimization
• Security implementation
• Backup and recovery procedures`,
    deliverables: [
      "Database requirements document",
      "Entity relationship diagrams",
      "Database schema and structure",
      "Stored procedures and functions",
      "Performance optimization report",
      "Security implementation guide",
      "Backup and recovery procedures",
      "Database documentation and user guide",
    ],
    milestones: [
      "Requirements analysis and design (Week 1-2)",
      "Database implementation (Week 3-4)",
      "Optimization and testing (Week 5-6)",
      "Documentation and handover (Week 7-8)",
    ],
    additionalTerms: `• Database hosting setup assistance included
• Performance monitoring for 30 days
• Training session for database administrators
• Migration from existing systems quoted separately
• Ongoing maintenance contracts available`,
    suggestedRate: "30,000 - 65,000 ETB",
    tags: ["Database", "SQL", "PostgreSQL", "MySQL", "MongoDB", "Optimization"],
  },
]

interface ContractTemplatesProps {
  onSelectTemplate: (template: ContractTemplate) => void
  onClose: () => void
}

export function ContractTemplates({ onSelectTemplate, onClose }: ContractTemplatesProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedComplexity, setSelectedComplexity] = useState("all")
  const [sortBy, setSortBy] = useState("popularity")

  const categories = ["all", "Development", "Design", "Analytics", "Content", "Creative", "Marketing"]
  const complexityLevels = ["all", "Simple", "Moderate", "Complex"]

  const filteredTemplates = contractTemplates
    .filter((template) => {
      const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
      const matchesSearch =
        searchQuery === "" ||
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesComplexity = selectedComplexity === "all" || template.complexity === selectedComplexity

      return matchesCategory && matchesSearch && matchesComplexity
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popularity":
          return b.popularity - a.popularity
        case "name":
          return a.name.localeCompare(b.name)
        case "complexity":
          const complexityOrder = { Simple: 1, Moderate: 2, Complex: 3 }
          return complexityOrder[a.complexity] - complexityOrder[b.complexity]
        default:
          return 0
      }
    })

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "Simple":
        return "bg-green-100 text-green-700"
      case "Moderate":
        return "bg-yellow-100 text-yellow-700"
      case "Complex":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getPopularityStars = (popularity: number) => {
    const stars = Math.floor(popularity / 20)
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < stars ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-7xl h-[90vh] flex flex-col border-0 shadow-2xl">
        <CardHeader className="border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Contract Templates</CardTitle>
              <p className="text-slate-600">Choose from pre-built templates to speed up contract creation</p>
            </div>
            <Button variant="ghost" onClick={onClose} className="hover:bg-red-50 hover:text-red-600">
              ✕
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex-1 min-w-64">
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedComplexity} onValueChange={setSelectedComplexity}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Complexity" />
              </SelectTrigger>
              <SelectContent>
                {complexityLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level === "all" ? "All Levels" : level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popularity</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="complexity">Complexity</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => {
              const IconComponent = template.icon
              return (
                <Card
                  key={template.id}
                  className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => onSelectTemplate(template)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <IconComponent className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-800 truncate">{template.name}</h3>
                        <p className="text-sm text-slate-600">{template.category}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex items-center">{getPopularityStars(template.popularity)}</div>
                          <span className="text-xs text-slate-500">({template.popularity}%)</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">{template.description}</p>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Duration:</span>
                        <span className="font-medium">{template.duration}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Payment:</span>
                        <span className="font-medium">{template.paymentStructure}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Rate:</span>
                        <span className="font-medium text-green-600">{template.suggestedRate}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <Badge className={getComplexityColor(template.complexity)}>{template.complexity}</Badge>
                      <div className="flex items-center text-sm text-slate-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {template.milestones.length} milestones
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {template.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {template.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{template.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white group-hover:bg-blue-700">
                      <FileText className="w-4 h-4 mr-2" />
                      Use Template
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-800 mb-2">No templates found</h3>
              <p className="text-slate-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
