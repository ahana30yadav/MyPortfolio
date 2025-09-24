import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CardComponent } from '../card/card.component';
import { Card } from '../_models/card';
import { Tag } from '../_models/tags';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
  providers: []
})
export class PortfolioComponent {

  projects: Card[] = [
   
   
    {
      id: 10,
      name: '12 Barcodes API',
      summary: 'The 12 Barcodes API is a user-friendly RESTful API designed to provide a simple and practical solution for generating barcodes in applications.',
      description: "This RESTful API serves as a playground to explore and master technologies from the Flask ecosystem and some software design. Embracing the Model-View-Controller (MVC) architecture and DRY principle, I strive for a clean, organized codebase that fosters maintainability and scalability - in the rare chance this project ever grows to something unexpected. To ensure clarity and ease of use, I've meticulously documented this project according to the OpenAPI standard with Swagger. One unique aspect of this project is its reliance on lightweight data processing, foregoing the need for a traditional database. To achieve this, I crafted a buffer to handle images so it deals with image data directly in memory, avoiding the need to write it down. This may impact latency since the images are served without the need for a retrieval move. No need for a persistent storage. This decision reflects my commitment to simplicity. You need a barcode image, you get it. You need a little bit of information for that type of barcode, you get it. ",
      projectLink: 'https://github.com/ahana/the-12-barcodes-api',
      tags: [ Tag.HTML5, Tag.CSS3, Tag.JAVASCRIPT, Tag.POSTMAN],
      pictures: ["../../assets/12_01.png", "../../assets/12_02.png", "../../assets/12_03.png", "../../assets/12_04.png", "../../assets/12_05.png"]
    },
    {
      id: 11,
      name: 'Notelock API',
      summary: 'Notelock is a Restful API in Java that uses Spring Boot and JWT for authentication and security. Its endpoints are designed to manage resources such as notebooks and notes, with data persisted in a PostgreSQL database.',
      description: "Notelock is a robust RESTful API designed to manage notebooks and notes efficiently. Developed using Java with Spring Boot and JWT authentication, Notelock offers endpoints to handle various resources, including notebooks and notes, with data persistence in a  database. With Notelock, users can perform CRUD (Create, Read, Update, Delete) operations on notebooks and notes, facilitating the organization and management of their digital notes. The API prioritizes security and authentication, utilizing Selenium for secure user authentication. Built with scalability and reliability in mind, Notelock ensures seamless integration with other systems and applications. Its user-friendly interface and intuitive design make it ideal for developers seeking a reliable solution for managing digital notebooks and notes. Whether you're a developer looking to streamline note management in your applications or an organization in need of a robust note-taking solution, Notelock provides the tools and functionalities to meet your needs effectively.",
      projectLink: 'https://github.com/ahana/notelock',
      tags: [Tag.JAVA,Tag.SELENIUM, Tag.SPRINGSECURITY , Tag.POSTMAN, Tag.JDBC, Tag.SQL],
      pictures: ["../../assets/n_01.png", "../../assets/n_02.png"]
    },
    
    {
      id: 13,
      name: 'Tutor Mate API',
      summary: 'This project is a RESTful API developed in Java and Spring Boot to manage appointments between students and tutors. It uses JDK 17 and PostgreSQL database with the specified database schema.',
      description: "Tutor-Mate is a RESTful API developed in Java using Spring Boot, designed to manage appointments between students and tutors. It utilizes JDK 17 and PostgreSQL for database management with a specified schema. The API provides various endpoints to handle resources such as students, tutors, schedules, materials, and appointments. The API's endpoints allow users to perform CRUD operations, enabling the creation, reading, updating, and deletion of records. For instance, the  endpoint manages student data, while the  endpoint manages tutor data. Schedules can be managed via the  endpoint, and educational materials are handled through the /materiais endpoint. The /agendamentos endpoint facilitates viewing and managing appointments specific to students or tutors. Built with a robust set of technologies, the Tutor-Mate API uses Java 17, Spring Boot for application development, Spring Boot Starter Data JPA for data persistence, Spring Boot Starter Web for web application development, and Spring Boot DevTools for enhanced productivity during development. PostgreSQL serves as the relational database, and Project Lombok helps reduce boilerplate code in Java. Maven is used as the dependency management and build automation tool.",
      projectLink: 'https://github.com/ahana/fmt-tutor-mate',
      tags: [Tag.JAVA, Tag.SPRINGBOOT, Tag.SPRINGWEB, Tag.POSTGRESQL, Tag.JPA, Tag.SQL],
      pictures: ["../../assets/tm_01.png", "../../assets/tm_02.png", "../../assets/tm_03.png"]
    },
    
    
   
    {
      id: 17,
      name: 'LabQuiz',
      summary: 'This project consists of an HTML/CSS form called LabQuiz, aimed at testing knowledge of HTML and CSS.',
      description: "LabQuiz is a project containing index.html (form structure), styles.css (styling), and README.md (project details). To use it, open index.html in a browser, fill out the form, and submit (styling only). The form's CSS includes text centering, custom colors, spacing, and border styling. This simple project helps practice HTML, CSS, and form design. It was developed as part of a practical exercise to practice frontend coding skills.",
      projectLink: 'https://github.com/ahana/labquiz',
      tags: [Tag.HTML5, Tag.CSS3],
      pictures: ["../../assets/labquiz_01.png"]
    },
    
    {
      id: 19,
      name: 'LabScore',
      summary: "LabScore is a simple but useful project for testing and practicing skills related to HTML, CSS, JavaScript, and design.",
      description: "LabScore is a small project focused on inputs and outputs to practice HTML5, CSS3, and JavaScript by creating an interactive web page. It allows users to enter grades and student names, calculate averages, display the multiplication table for a chosen number, answer a quiz with confirmations, calculate grades for a specific subject, and determine the highest number among four inputs. The interface is user-friendly and responsive, dynamically showing and hiding results using JavaScript.",
      projectLink: 'https://github.com/ahana/labscore',
      tags: [Tag.HTML5, Tag.CSS3],
      pictures: ["../../assets/labscore_01.png"]
    },

  ]


  constructor(private titleService: Title) {
    this.titleService.setTitle('BC | Portfolio')
  }

  trackById(index: number, project: Card): number {
    return project.id;
  }

}
