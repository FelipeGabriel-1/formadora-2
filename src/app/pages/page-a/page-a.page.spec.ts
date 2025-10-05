import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageAPage } from './page-a.page';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IonicModule } from '@ionic/angular';

describe('PageAPage', () => {
  let component: PageAPage;
  let fixture: ComponentFixture<PageAPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PageAPage],
      imports: [IonicModule.forRoot(), HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(PageAPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

