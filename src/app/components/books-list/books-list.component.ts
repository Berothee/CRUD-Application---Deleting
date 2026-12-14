import { Component, OnInit } from '@angular/core';
import { CrudService } from '../../service/crud.service';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent implements OnInit {

  Books: any = [];

  constructor(private crudService: CrudService) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.crudService.getBooks().subscribe({
      next: (res) => {
        this.Books = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  delete(id: any, i: any): void {

    if (!id) {
      alert('Book ID is missing.');
      return;
    }

    if (window.confirm('Are you sure you want to delete this book?')) {

      this.crudService.deleteBook(id).subscribe({

        next: () => {
          this.Books.splice(i, 1);
          this.loadBooks();
          alert('Book deleted successfully!');
        },

        error: (err) => {
          console.error(err);
          alert('Delete failed: ' + err.status + ' ' +
            (err.error?.message || err.message));
        }

      });
    }
  }
}