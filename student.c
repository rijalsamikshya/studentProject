#include <stdio.h>
#include <string.h>

struct Student {
    int id;
    char name[50];
    float marks;
};

struct Student students[100];
int count = 0;

void addStudent() {
    printf("Enter ID: ");
    scanf("%d", &students[count].id);
    printf("Enter Name: ");
    scanf(" %[^\n]s", students[count].name);
    printf("Enter Marks: ");
    scanf("%f", &students[count].marks);
    count++;
    printf("Student added!\n");
}

void viewStudents() {
    printf("\n--- All Students ---\n");
    for(int i=0; i<count; i++) {
        printf("ID:%d, Name:%s, Marks:%.2f\n", students[i].id, students[i].name, students[i].marks);
    }
}

void searchStudent() {
    int id, found=0;
    printf("Enter ID to search: ");
    scanf("%d", &id);
    for(int i=0; i<count; i++) {
        if(students[i].id == id) {
            printf("Found Student: ID:%d, Name:%s, Marks:%.2f\n", students[i].id, students[i].name, students[i].marks);
            found=1;
        }
    }
    if(!found) printf("Student not found.\n");
}

int main() {
    int choice;
    do {
        printf("\n1 Add Student\n2 View Students\n3 Search Student\n4 Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);
        switch(choice) {
            case 1: addStudent(); break;
            case 2: viewStudents(); break;
            case 3: searchStudent(); break;
        }
    } while(choice != 4);

    return 0;
}