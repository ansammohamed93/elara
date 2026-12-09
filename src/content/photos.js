// كل الصور في public/img. الاسم بس هو اللي في ملفات المحتوى، والمسار بيتبني هنا
// عشان يشتغل تحت اسم الريبو على GitHub Pages.
export function photo(name) {
  return import.meta.env.BASE_URL + "img/" + name;
}
