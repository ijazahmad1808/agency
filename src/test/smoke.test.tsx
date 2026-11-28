import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { POSTS } from '../data/posts'
import { PROJECTS } from '../data/projects'

function renderAt(route: string) {
  window.history.pushState({}, '', route)
  return render(<App />)
}

describe('route smoke tests', () => {
  it('renders the home page', async () => {
    renderAt('/')
    expect(await screen.findByText(/Build Stunning with/i)).toBeInTheDocument()
  })

  it('renders the blog index with every post', async () => {
    renderAt('/blog')
    expect(await screen.findByText(/Notes from the/i)).toBeInTheDocument()
    for (const post of POSTS) {
      expect(await screen.findByText(post.title)).toBeInTheDocument()
    }
  })

  it('renders a blog article', async () => {
    const post = POSTS[0]
    renderAt(`/blog/${post.slug}`)
    expect(await screen.findByRole('heading', { name: post.title })).toBeInTheDocument()
  })

  it('renders the work index', async () => {
    renderAt('/work')
    expect(await screen.findByText(/Selected/i)).toBeInTheDocument()
    for (const project of PROJECTS) {
      expect(await screen.findByText(project.title)).toBeInTheDocument()
    }
  })

  it('renders a project detail page', async () => {
    const project = PROJECTS[0]
    renderAt(`/work/${project.slug}`)
    expect(await screen.findByRole('heading', { name: project.title })).toBeInTheDocument()
  })

  it('renders services, about, contact and 404 without crashing', async () => {
    renderAt('/services')
    expect(await screen.findByText(/What we/i)).toBeInTheDocument()

    window.history.pushState({}, '', '/about')
    render(<App />)

    window.history.pushState({}, '', '/contact')
    render(<App />)

    window.history.pushState({}, '', '/definitely-not-a-page')
    render(<App />)
    expect(await screen.findByText(/404/)).toBeInTheDocument()
  })
})
