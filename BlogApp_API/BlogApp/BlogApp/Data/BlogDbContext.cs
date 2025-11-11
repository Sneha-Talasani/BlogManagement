using BlogApp.Models;
using Microsoft.EntityFrameworkCore;
using static BlogApp.Models.BlogPost;

namespace BlogApp.Data
{
    public class BlogDbContext : DbContext
    {
        public BlogDbContext(DbContextOptions<BlogDbContext> options) : base(options) { }
        public DbSet<Blog> Blogs { get; set; }
    }
}
