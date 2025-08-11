new Vue({
  el: "#app",
  data() {
    return {
      currentCardBackground: Math.floor(Math.random() * 20 + 1),
      cardName: "",
      cardNumber: "",
      cardMonth: "",
      cardYear: "",
      cardCvv: "",
      minCardYear: new Date().getFullYear(),
      amexCardMask: "#### ###### #####",
      otherCardMask: "#### #### #### ####",
      cardNumberTemp: "",
      isCardFlipped: false,
      focusElementStyle: null,
      isInputFocused: false,
      errorMessage: "",
      cardTypeResult: ""
    };
  },
  mounted() {
    this.cardNumberTemp = this.otherCardMask;
    document.getElementById("cardNumber").focus();
  },
  computed: {
    getCardType() {
      return this.identifyCard(this.cardNumber).toLowerCase().replace(/\s+/g, '');
    },
    generateCardNumberMask() {
      return this.getCardType === "americanexpress" ? this.amexCardMask : this.otherCardMask;
    },
    minCardMonth() {
      if (this.cardYear === this.minCardYear) return new Date().getMonth() + 1;
      return 1;
    }
  },
  methods: {
    flipCard(status) {
      this.isCardFlipped = status;
    },
    focusInput(e) {
      this.isInputFocused = true;
      let targetRef = e.target.dataset.ref;
      let target = this.$refs[targetRef];
      this.focusElementStyle = {
        width: `${target.offsetWidth}px`,
        height: `${target.offsetHeight}px`,
        transform: `translateX(${target.offsetLeft}px) translateY(${target.offsetTop}px)`
      };
    },
    blurInput() {
      let vm = this;
      setTimeout(() => {
        if (!vm.isInputFocused) {
          vm.focusElementStyle = null;
        }
      }, 300);
      vm.isInputFocused = false;
    },
    identifyCard(card) {
      card = String(card).replace(/\D/g, '');
      const firstTwo = card.slice(0, 2);
      const firstThree = card.slice(0, 3);
      const firstFour = card.slice(0, 4);

      if (card.startsWith('4')) return "Visa";
      else if (
        firstFour === '2200' ||
        firstFour === '2201' ||
        firstFour === '2202' ||
        firstFour === '2203' ||
        firstFour === '2204'
      ) return "Mir";
      else if (card.startsWith('5') || card.startsWith('2')) return "Mastercard";
      else if (card.startsWith('34') || card.startsWith('37')) return "American Express";
      else if (
        card.startsWith('6011') ||
        card.startsWith('65') ||
        (parseInt(firstTwo) >= 44 && parseInt(firstTwo) <= 49)
      ) return "Discover";
      else if (
        ['300','301','302','303','304','305'].includes(firstThree) ||
        card.startsWith('36') ||
        card.startsWith('38')
      ) return "Diners Club";
      else if (parseInt(firstFour) >= 3528 && parseInt(firstFour) <= 3589) return "JCB";
      else if (
        card.startsWith('3') ||
        card.startsWith('5') ||
        card.startsWith('6') ||
        card.startsWith('8') ||
        ['60','65','81','82'].includes(firstTwo) ||
        firstThree === '508' ||
        ['353','356'].includes(firstThree)
      ) return "RuPay";
      else if (firstTwo === '62') return "UnionPay";
      else if (card.startsWith('9792')) return "Troy";
      else if (/^9\d{1}/.test(firstTwo)) return "BC Card";
      else return "Unknown Card Type";
    },
    luhnCheck(card) {
      let total = 0;
      card = String(card).replace(/\D/g, '');
      let reverse = card.split('').reverse();
      for (let i = 0; i < reverse.length; i++) {
        let num = parseInt(reverse[i], 10);
        if (i % 2 !== 0) {
          num *= 2;
          if (num > 9) num -= 9;
        }
        total += num;
      }
      return total % 10 === 0;
    },
    revealCardType() {
      const clean = this.cardNumber.replace(/\D/g, '');

      if (clean.length < 12) {
        this.errorMessage = "❌ Please enter at least 12 digits.";
        this.cardTypeResult = "";
        return;
      }

      if (!this.luhnCheck(clean)) {
        this.errorMessage = "❌ This card number is not valid.";
        this.cardTypeResult = "";
        return;
      }

      this.errorMessage = "";
      this.cardTypeResult = `Card Type: ${this.identifyCard(clean)}`;
    }
  }
});
