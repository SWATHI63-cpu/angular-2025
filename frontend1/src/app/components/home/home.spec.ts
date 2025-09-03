import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';  // ✅ correct relative path

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeComponent]   // ✅ use declarations
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);  // ✅ use HomeComponent
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

