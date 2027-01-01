import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  signal,
  ViewChildren,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { AudioPlayerComponent } from './audio-player/audio-player.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    AudioPlayerComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChildren('scratchCanvas') scratchCanvases!: QueryList<
    ElementRef<HTMLCanvasElement>
  >;
  private readonly guestParamName = 'for';
  private readonly createParamName = 'create';
  readonly guestFallbackName = 'Guest';
  private readonly encryptionSecret = 'Keval-Maitri-wedding-2026';
  private timer: any;
  private scratchContexts: Array<CanvasRenderingContext2D | null> = [
    null,
    null,
    null,
    null,
  ];
  private scratchPointerStates = new Map<number, boolean>();

  showEnvelope = true;
  guestName = this.guestFallbackName;
  copy = {
    envelopeSeal: 'K ♥️ M',
    mantra: {
      symbol: 'ॐ',
      title: '|| मंगल मंत्र ||',
      lines: [
        'केवलं सत्यं मैत्री च, हृदये वसताम् सदा ।',
        'श्रीगणेशकृपायाश्च, मङ्गलं भवतु ध्रुवम् ॥',
      ],
      translation: [
        'May purity, truth, and friendship always dwell in the heart',
        'by Shri Ganesha’s grace, let auspiciousness be assured.',
      ],
    },
    invitation: {
      teaser: 'You are lovingly invited to celebrate our wedding with us',
      couple: 'Keval & Maitri',
      note: 'Your presence will make this auspicious occasion truly special.',
    },
    countdown: {
      pre: 'A lifetime of togetherness begins with one sacred step',
      title: 'The wedding countdown is on!',
      revealDate: 'Tuesday, 02 · 02 · 2027',
      prompt: 'Scratch all the cards to reveal the special date.',
      ariaLabel: 'Scratch reveal card',
    },
    families: {
      groom: {
        heading: "Groom's Family",
        subtitle: 'Welcoming family traditions',
        message: 'We request the pleasure of your presence and blessings',
      },
      bride: {
        heading: "Bride's Family",
        subtitle: `Cherishing family's blessings`,
        message: 'Eager to celebrate this joyous occasion with your presence',
      },
    },
    festivities: {
      heading: 'Wedding Festivities',
    },
    venueSection: {
      heading: 'Venue',
      button: 'Open in Maps',
      mapAlt: 'Manish Aura Grand map',
    },
    closing: {
      blessing: 'Awaiting your blessings',
      signoff: 'With love - Keval & Maitri',
    },
  };
  scratchRevealed = [false, false, false, false];
  countdown = { days: 0, hours: 0, mins: 0, secs: 0 };
  countdownItems = [
    { l: 'Days', v: 0 },
    { l: 'Hours', v: 0 },
    { l: 'Mins', v: 0 },
    { l: 'Secs', v: 0 },
  ];
  petals = Array.from({ length: 15 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 8,
    emoji: [
      '🌸',
      '🪷',
      '✨',
      '🎉',
      '🌼',
      '🌺',
      '🌹',
      '🌷',
      '💐',
      '🌻',
      '♥️',
      '💛',
      '🌸',
      '🪷',
      '✨',
      '🎉',
      '🌼',
      '🌺',
      '🌹',
      '🌷',
      '💐',
      '🌻',
      '♥️',
      '💛',
    ][i % 18],
  }));
  brideFamily = {
    parents: 'D/O Shree Pankaj Parekh & Smt. Nita Parekh',
    family: 'Parekh Family',
  };
  groomFamily = {
    parents: 'S/O Shree Hitendra Ajmera & Smt. Kavita Ajmera',
    family: 'Ajmera Family',
  };
  venue = {
    name: 'Manish Aura Grand',
    address:
      'NH-8, opp. RTO Darjipura, near Golden Chowkdi, Harni, Vadodara, Gujarat 390022',
    map: 'https://maps.app.goo.gl/wyqB9WWuvL1xPzC28',
    image: 'assets/photos/manish-aura-venue.avif',
  };
  festivities = [
    {
      date: '1st Feb 2027',
      title: 'Ganesh Pooja',
      hashtag: '#GaneshPooja',
      time: '3:00 PM',
      foodTime: 'Lunch · 12:30 PM',
      image: 'assets/photos/ganesh-pooja.png',
      details: "An auspicious pooja seeking Lord Ganesha's blessings",
    },
    {
      date: '1st Feb 2027',
      title: 'Haldi Ceremony',
      hashtag: '#HaldiRangMaitriKevalSang',
      time: '04:00 PM',
      foodTime: 'Followed by Snacks',
      image: 'assets/photos/haldi.jpg',
      details: 'Colorful haldi ceremony with family blessings',
    },
    {
      date: '1st Feb 2027',
      title: 'Sangeet Ceremony',
      hashtag: '#SwingWithKeval&Maitri',
      time: '7:30 PM',
      foodTime: 'Followed by Dinner',
      image: 'assets/photos/sangeet-night.png',
      details: 'An evening of lively performances and family moments',
    },
    {
      date: '2nd Feb 2027',
      title: 'Wedding Ceremony',
      hashtag: '#KevalMaitriSaathVachan',
      time: '12:39 PM',
      foodTime: 'Followed by Lunch',
      image: 'assets/photos/phere.png',
      details:
        'Blessings and rituals at Manish Aura Grand to share heartfelt vows',
    },
  ];
  isPlaying = signal(false);

  constructor() {}

  get isAllCardsScratched(): boolean {
    return this.scratchRevealed.every((revealed) => revealed);
  }

  async ngOnInit() {
    const createGuestName = this.getCreateParamName();
    if (createGuestName) {
      const inviteUrl = await this.generateInviteUrl(createGuestName);
      if (inviteUrl && typeof window !== 'undefined') {
        window.location.replace(inviteUrl);
        return;
      }
    }

    this.startCountdown();
    void this.loadGuestNameFromUrl();
    setTimeout(() => {
      this.closeEnvelope();
    }, 3500);
  }
  ngAfterViewInit() {
    requestAnimationFrame(() => this.setupScratchCards());
    window.addEventListener('resize', this.handleScratchResize);
  }

  startCountdown() {
    const target = new Date('2027-02-02T12:39:00+05:30').getTime();
    this.timer = setInterval(() => {
      const diff = target - Date.now();
      if (diff <= 0) {
        clearInterval(this.timer);
        return;
      }

      this.countdown.days = Math.floor(diff / (1000 * 60 * 60 * 24));
      this.countdown.hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      this.countdown.mins = Math.floor((diff / (1000 * 60)) % 60);
      this.countdown.secs = Math.floor((diff / 1000) % 60);

      this.countdownItems[0].v = this.countdown.days;
      this.countdownItems[1].v = this.countdown.hours;
      this.countdownItems[2].v = this.countdown.mins;
      this.countdownItems[3].v = this.countdown.secs;
    }, 1000);
  }

  private handleScratchResize = () => {
    requestAnimationFrame(() => this.setupScratchCards());
  };
  private setupScratchCards() {
    const canvases = this.scratchCanvases?.toArray() ?? [];
    canvases.forEach((canvasRef, index) => {
      this.setupScratchCanvas(canvasRef.nativeElement, index);
    });
  }
  private setupScratchCanvas(canvas: HTMLCanvasElement, index: number) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));

    const ctx = canvas.getContext('2d');
    this.scratchContexts[index] = ctx;
    if (!ctx) {
      return;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#f3c76d');
    gradient.addColorStop(1, '#b5832a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = 'rgba(92, 26, 26, 0.72)';
    ctx.font = '600 14px "Playfair Display", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch', rect.width / 2, rect.height / 2 - 8);

    ctx.font = '500 11px Arial';
    ctx.fillText('✨', rect.width / 2, rect.height / 2 + 16);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.strokeRect(0, 0, rect.width, rect.height);
  }
  startScratch(index: number, event: PointerEvent) {
    if (this.scratchRevealed[index]) {
      return;
    }

    event.preventDefault();
    this.scratchPointerStates.set(index, true);
    this.scratchAt(index, event);
  }
  scratch(index: number, event: PointerEvent) {
    if (!this.scratchPointerStates.get(index) || this.scratchRevealed[index]) {
      return;
    }

    event.preventDefault();
    this.scratchAt(index, event);
  }
  endScratch(index: number) {
    this.scratchPointerStates.set(index, false);
    this.checkScratchReveal(index);
  }
  private scratchAt(index: number, event: PointerEvent) {
    const canvas = this.scratchCanvases?.toArray()[index]?.nativeElement;
    const ctx = this.scratchContexts[index];
    if (!canvas || !ctx) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  private checkScratchReveal(index: number) {
    const canvas = this.scratchCanvases?.toArray()[index]?.nativeElement;
    const ctx = this.scratchContexts[index];
    if (!canvas || !ctx || this.scratchRevealed[index]) {
      return;
    }

    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparentPixels = 0;

    for (let i = 3; i < imageData.length; i += 4) {
      if (imageData[i] < 128) {
        transparentPixels++;
      }
    }

    const revealRatio = transparentPixels / (width * height);
    if (revealRatio > 0.16) {
      this.scratchRevealed[index] = true;
    }
  }
  closeEnvelope() {
    this.showEnvelope = false;
    this.isPlaying.set(true);
  }
  openEnvelope() {
    this.closeEnvelope();
  }

  private async encryptName(value: string): Promise<string> {
    const cleanName = value.trim().replace(/\s+/g, ' ').replace(/[<>]/g, '');

    if (!cleanName) {
      throw new Error('Guest name is required');
    }

    if (typeof window === 'undefined' || !window.crypto?.subtle) {
      throw new Error('Web Crypto API is not available in this environment');
    }

    const key = await this.getEncryptionKey();
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encodedName = new TextEncoder().encode(cleanName);
    const encryptedBuffer = await window.crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      encodedName,
    );

    const encryptedBytes = new Uint8Array(
      iv.length + encryptedBuffer.byteLength,
    );
    encryptedBytes.set(iv, 0);
    encryptedBytes.set(new Uint8Array(encryptedBuffer), iv.length);

    return this.base64UrlEncode(encryptedBytes);
  }

  private getCreateParamName(): string {
    if (typeof window === 'undefined') {
      return '';
    }

    const params = new URLSearchParams(window.location.search);
    const value = params.get(this.createParamName);
    return value ? value.trim() : '';
  }

  private async generateInviteUrl(name: string): Promise<string> {
    if (typeof window === 'undefined') {
      return '';
    }

    const encryptedName = await this.encryptName(name);
    const url = new URL(window.location.href);
    url.searchParams.delete(this.createParamName);
    url.searchParams.set(this.guestParamName, encryptedName);
    url.hash = '';

    return url.toString();
  }

  private async loadGuestNameFromUrl(): Promise<void> {
    const resolvedGuestName = await this.resolveGuestNameFromUrl();
    if (resolvedGuestName) {
      this.guestName = resolvedGuestName;
    }
  }

  private async resolveGuestNameFromUrl(): Promise<string> {
    if (typeof window === 'undefined') {
      return this.guestFallbackName;
    }

    const params = new URLSearchParams(window.location.search);
    const encryptedName = params.get(this.guestParamName);

    if (!encryptedName) {
      return this.guestFallbackName;
    }

    try {
      const decryptedName = await this.decryptName(encryptedName);
      const normalizedName = decryptedName
        .trim()
        .replace(/\s+/g, ' ')
        .replace(/[<>]/g, '');

      return normalizedName.length ? normalizedName : this.guestFallbackName;
    } catch {
      return this.guestFallbackName;
    }
  }

  private async decryptName(value: string): Promise<string> {
    const key = await this.getEncryptionKey();
    const encryptedBytes = this.base64UrlDecode(value);

    if (encryptedBytes.length < 12 + 16) {
      throw new Error('Invalid encrypted guest name');
    }

    const iv = encryptedBytes.slice(0, 12);
    const cipherText = encryptedBytes.slice(12);
    const decrypted = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      cipherText,
    );

    return new TextDecoder().decode(decrypted);
  }

  private async getEncryptionKey(): Promise<CryptoKey> {
    const encoder = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.digest(
      'SHA-256',
      encoder.encode(this.encryptionSecret),
    );

    return window.crypto.subtle.importKey(
      'raw',
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt'],
    );
  }

  private base64UrlEncode(value: Uint8Array): string {
    let binary = '';

    value.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });

    return btoa(binary)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '');
  }

  private base64UrlDecode(value: string): Uint8Array {
    const normalizedValue = value.replace(/-/g, '+').replace(/_/g, '/');
    const paddedValue = normalizedValue.padEnd(
      normalizedValue.length + ((4 - (normalizedValue.length % 4)) % 4),
      '=',
    );
    const binaryString = atob(paddedValue);
    const bytes = new Uint8Array(binaryString.length);

    for (let index = 0; index < binaryString.length; index++) {
      bytes[index] = binaryString.charCodeAt(index);
    }

    return bytes;
  }

  ngOnDestroy() {
    clearInterval(this.timer);
    window.removeEventListener('resize', this.handleScratchResize);
  }
}
