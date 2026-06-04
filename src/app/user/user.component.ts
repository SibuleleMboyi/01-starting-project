import {Component, computed, Input, input, signal} from '@angular/core';
import {DUMMY_USERS} from "../dummy-users";

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length)
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // @Input({required: true}) public avatar!: string;
  // @Input({required: true}) public name!: string;

   public avatar = input<string>();
   public name = input.required<string>();

  //public selectedUser: any = DUMMY_USERS[randomIndex];
  public selectedUser: any = signal(DUMMY_USERS[randomIndex]);
  public imagePath = computed(() => 'assets/users/'+ this.selectedUser()?.avatar)

  // get imagePath() {
  //    return 'assets/users/'+ this.avatar
  // }

  onSelectUser() {
    const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length)
    //this.selectedUser = DUMMY_USERS[randomIndex]
    this.selectedUser.set(DUMMY_USERS[randomIndex])
    console.log("Clicked")
  }
}
