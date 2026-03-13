import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;

class Student {
    int id;
    String name;
    float marks;
    Student(int id, String name, float marks) {
        this.id = id; this.name = name; this.marks = marks;
    }
}

public class StudentApp {
    static ArrayList<Student> students = new ArrayList<>();

    public static void main(String[] args) {
        JFrame frame = new JFrame("Student Management");
        frame.setSize(500,400);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new FlowLayout());

        JButton addBtn = new JButton("Add Student");
        JButton viewBtn = new JButton("View Students");

        addBtn.addActionListener(e -> {
            try {
                int id = Integer.parseInt(JOptionPane.showInputDialog("Enter ID"));
                String name = JOptionPane.showInputDialog("Enter Name");
                float marks = Float.parseFloat(JOptionPane.showInputDialog("Enter Marks"));
                students.add(new Student(id,name,marks));
                JOptionPane.showMessageDialog(null,"Student Added!");
            } catch(Exception ex){ JOptionPane.showMessageDialog(null,"Invalid input!"); }
        });

        viewBtn.addActionListener(e -> {
            StringBuilder sb = new StringBuilder();
            for(Student s: students)
                sb.append("ID:").append(s.id).append(", Name:").append(s.name).append(", Marks:").append(s.marks).append("\n");
            JOptionPane.showMessageDialog(null, sb.length()>0 ? sb.toString() : "No students.");
        });

        frame.add(addBtn);
        frame.add(viewBtn);
        frame.setVisible(true);
    }
}