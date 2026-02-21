# Cara Membuat GitHub Personal Access Token

## Langkah 1: Buat Token di GitHub

1. Buka: https://github.com/settings/tokens
2. Klik **"Generate new token"** > **"Generate new token (classic)"**
3. Isi form:
   - **Note**: "Website BankKu"
   - **Expiration**: 90 days (atau pilih durasi lain)
   - **Centang scope**: ☑️ **repo** (centang semua di bawah repo)
4. Scroll ke bawah, klik **"Generate token"**
5. **COPY TOKEN** (seperti: ghp_xxxxxxxxxxxxxxxxxxxx)
   ⚠️ **SIMPAN TOKEN INI!** Tidak akan muncul lagi!

## Langkah 2: Push dengan Token

Di terminal, jalankan:
```bash
git push -u origin main
```

Saat diminta:
- **Username**: Daffa210
- **Password**: [PASTE TOKEN YANG TADI DI-COPY]

✅ Token akan disimpan oleh Git Credential Manager

---

## Alternatif: Simpan Token di Remote URL

```bash
# Ganti remote URL dengan token
git remote set-url origin https://TOKEN@github.com/Daffa210/website-bankku-Dzuko.git

# Contoh (ganti TOKEN dengan token asli):
git remote set-url origin https://ghp_xxxxxxxxxxxxxxxxxxxx@github.com/Daffa210/website-bankku-Dzuko.git

# Push
git push -u origin main
```

⚠️ **Hati-hati**: Token akan tersimpan di file .git/config (jangan share)
