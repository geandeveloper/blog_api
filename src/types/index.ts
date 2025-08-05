export interface BlogPost {
  id: number;
  title: string;
  content: string;
  created_at: Date;
  updated_at: Date;
}

export interface Comment {
  id: number;
  post_id: number;
  author_name: string;
  content: string;
  created_at: Date;
}

export interface BlogPostWithCommentCount extends Omit<BlogPost, 'content'> {
  comment_count: number;
}

export interface BlogPostWithComments extends BlogPost {
  comments: Comment[];
}

export interface CreateBlogPostDto {
  title: string;
  content: string;
}

export interface CreateCommentDto {
  author_name: string;
  content: string;
}