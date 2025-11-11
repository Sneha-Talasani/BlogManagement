using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BlogApp.Data;
using BlogApp.Models;
using BlogApp.DTOs;
using System.Reflection.Metadata;
using static BlogApp.Models.BlogPost;

namespace BlogApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BlogsController : ControllerBase
    {
        private readonly BlogDbContext _context;
        public BlogsController(BlogDbContext context) => _context = context;

        
        [HttpPost]
        public async Task<IActionResult> CreateBlog([FromBody] BlogCreateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var blog = new Blog
            {
                Title = dto.Title,
                Content = dto.Content,
                Author = dto.Author,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Blogs.Add(blog);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetBlogById), new { id = blog.Id }, new { success = true, data = blog });
        }

        
        [HttpGet]
        public async Task<IActionResult> GetBlogs([FromQuery] string? author, [FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            var query = _context.Blogs.AsQueryable();

            if (!string.IsNullOrEmpty(author))
                query = query.Where(b => b.Author.Contains(author));

            var total = await query.CountAsync();
            var blogs = await query
                .OrderByDescending(b => b.CreatedAt)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return Ok(new { success = true, total, data = blogs });
        }

        
        [HttpGet("{id}")]
        public async Task<IActionResult> GetBlogById(int id)
        {
            var blog = await _context.Blogs.FindAsync(id);
            if (blog == null)
                return NotFound(new { success = false, message = "Blog not found" });

            return Ok(new { success = true, data = blog });
        }

        
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBlog(int id, [FromBody] BlogUpdateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existing = await _context.Blogs.FindAsync(id);
            if (existing == null)
                return NotFound(new { success = false, message = "Blog not found" });

            existing.Title = dto.Title;
            existing.Content = dto.Content;
            existing.Author = dto.Author;
            existing.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return Ok(new { success = true, message = "Blog updated successfully", data = existing });
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBlog(int id)
        {
            var blog = await _context.Blogs.FindAsync(id);
            if (blog == null)
                return NotFound(new { success = false, message = "Blog not found" });

            _context.Blogs.Remove(blog);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, message = "Blog deleted successfully" });
        }
    }
}
