// TỰ ĐỘNG CHÉP từ backend/src/listings/listing-domain.ts — chạy `npm run sync-domain` để cập nhật.
export const fieldTypes = ['text','textarea','number','currency','select','multi-select','radio','checkbox','date','year','location','image','video','boolean','range'] as const;
export type FieldType = typeof fieldTypes[number];
export type Field = {
  key: string; label: string; type: FieldType; required: boolean; enabled: boolean;
  options: { value: string; label: string; parentOptionId?: string }[];
  config: { min?: number; max?: number; minLength?: number; maxLength?: number; integer?: boolean; unit?: string; placeholder?: string; help?: string;
    visibleWhen?: { field: string; operator: 'eq' | 'ne' | 'in'; value: unknown } };
};
/**
 * config.condition: 'required' (mặc định) bắt chọn tình trạng hàng; 'none' cho chuyên mục không có khái niệm hàng mới/cũ (dịch vụ, bất động sản, thú cưng...).
 * config.minPrice / maxPrice: giới hạn giá (VND) áp dụng cho các chế độ giá có nhập số tiền; mặc định tối thiểu 1.000 đ.
 */
export type Template = { id: string; categoryId: string; version: number; name: string; fields: Field[]; config: { priceModes: string[]; condition?: 'required' | 'none'; minPrice?: number; maxPrice?: number } };
export type ListingData = {
  title?: string; description?: string; condition?: string; priceMode?: string; price?: string; salePrice?: string; negotiable?: boolean;
  location?: { province?: string; district?: string; ward?: string; address?: string; hideExact?: boolean; latitude?: number; longitude?: number };
  contact?: { name?: string; phone?: string; email?: string };
  values?: Record<string, unknown>; images?: string[]; videos?: string[]; videoLinks?: string[];
};
export const priceModes = ['FIXED','CONTACT','FREE','HOUR','DAY','MONTH','M2'];
export const conditions = ['NEW','LIKE_NEW','USED_GOOD','USED_FAIR','FOR_PARTS'];
export const DEFAULT_MIN_PRICE = 1000;
const MAX_PRICE = 9999999999999;

/**
 * Nhận diện địa chỉ giao dịch chi tiết (số nhà + tên đường, ngõ/hẻm số...) để không lộ vị trí chính xác trong mô tả.
 * Chỉ bắt mẫu địa chỉ thật; các từ chung như "gần đường lớn" hay "số 2 phòng ngủ" không bị chặn.
 */
export function looksLikeStreetAddress(text: string): boolean {
  const t = (text ?? '').normalize('NFC');
  const patterns = [
    /(?<![\p{L}\d])(?:số nhà|nhà số|sn)\s*\.?\s*\d+[a-z]?/iu,
    /(?<![\p{L}\d\/])\d{1,4}[a-z]?(?:[\/\-]\d{1,4}[a-z]?)*\s+(?:đường|phố|ngõ|ngách|hẻm|kiệt)\s+\p{L}{2,}/iu,
    /(?<![\p{L}\d])(?:ngõ|ngách|hẻm|kiệt)\s*\.?\s*\d+/iu,
  ];
  return patterns.some(pattern => pattern.test(t));
}
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
const blank = (value: unknown) => value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length);
export const uuid = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
export function visible(field: Field, values: Record<string, unknown>, fields: Field[], seen = new Set<string>()): boolean {
  if (!field.enabled || seen.has(field.key)) return false;
  const rule = field.config.visibleWhen;
  if (!rule) return true;
  const dependency = fields.find(item => item.key === rule.field);
  if (!dependency) return false;
  seen.add(field.key);
  if (!visible(dependency, values, fields, seen)) return false;
  const value = values[rule.field];
  return rule.operator === 'eq' ? value === rule.value : rule.operator === 'ne' ? !blank(value) && value !== rule.value : Array.isArray(rule.value) && rule.value.includes(value);
}

/** Configuration is bounded, declarative and non-executable. No eval or user regexes. */
export function validateTemplate(input: unknown): string | null {
  if (!record(input) || typeof input.name !== 'string' || !input.name.trim() || input.name.length > 150 || !Array.isArray(input.fields) || input.fields.length > 80) return 'Cấu hình biểu mẫu không hợp lệ.';
  if (!record(input.config) || !Array.isArray(input.config.priceModes) || !input.config.priceModes.length || input.config.priceModes.some(mode => !priceModes.includes(mode as string))) return 'Chế độ giá không hợp lệ.';
  if (input.config.condition!==undefined && !['required','none'].includes(input.config.condition as string)) return 'Cấu hình tình trạng hàng không hợp lệ.';
  for (const key of ['minPrice','maxPrice']) {
    const value = input.config[key];
    if (value!==undefined && (typeof value!=='number' || !Number.isFinite(value) || value<0 || value>MAX_PRICE)) return 'Giới hạn giá không hợp lệ.';
  }
  if (typeof input.config.minPrice==='number' && typeof input.config.maxPrice==='number' && input.config.minPrice>input.config.maxPrice) return 'Giá tối thiểu lớn hơn giá tối đa.';
  const keys = new Set<string>();
  for (const raw of input.fields) {
    if (!record(raw) || typeof raw.key !== 'string' || !/^[a-z][a-z0-9_]{0,63}$/.test(raw.key) || keys.has(raw.key)) return 'Mã trường không hợp lệ hoặc bị trùng.';
    if (['constructor','prototype','__proto__'].includes(raw.key)) return 'Mã trường không được phép.';
    if (typeof raw.label !== 'string' || !raw.label.trim() || raw.label.length>150 || !fieldTypes.includes(raw.type as FieldType) || typeof raw.required!=='boolean' || typeof raw.enabled!=='boolean' || !record(raw.config) || !Array.isArray(raw.options) || raw.options.length>100) return 'Định nghĩa trường không hợp lệ.';
    const optionValues = new Set<string>();
    for (const option of raw.options) {
      if (!record(option) || typeof option.value!=='string' || !option.value || option.value.length>120 || typeof option.label!=='string' || !option.label.trim() || option.label.length>150 || optionValues.has(option.value)) return 'Tùy chọn không hợp lệ hoặc bị trùng.';
      optionValues.add(option.value);
    }
    if (['select','radio','multi-select'].includes(raw.type as string) && !raw.options.length) return 'Trường lựa chọn cần có tùy chọn.';
    for (const [key,value] of Object.entries(raw.config)) {
      if (['min','max','minLength','maxLength'].includes(key)) {
        if (typeof value!=='number' || !Number.isFinite(value) || Math.abs(value)>1e13 || (key.includes('Length') && (!Number.isInteger(value) || value<0 || value>10000))) return 'Giới hạn trường không hợp lệ.';
      } else if (key === 'integer') {
        if (typeof value!=='boolean') return 'Thuộc tính số nguyên không hợp lệ.';
      } else if (['unit','placeholder','help'].includes(key)) {
        if (typeof value!=='string' || value.length>500) return 'Nội dung hướng dẫn quá dài.';
      } else if (key === 'visibleWhen') {
        if (!record(value) || typeof value.field!=='string' || !keys.has(value.field) || !['eq','ne','in'].includes(value.operator as string)) return 'Điều kiện chỉ được tham chiếu trường đứng trước.';
        if (value.operator==='in' ? !Array.isArray(value.value) || value.value.length>100 || value.value.some(v=>!['string','number','boolean'].includes(typeof v)) : !['string','number','boolean'].includes(typeof value.value)) return 'Giá trị điều kiện không hợp lệ.';
      } else return 'Thuộc tính kiểm tra trường không được hỗ trợ.';
    }
    if (typeof raw.config.min==='number' && typeof raw.config.max==='number' && raw.config.min>raw.config.max) return 'Giá trị tối thiểu lớn hơn tối đa.';
    keys.add(raw.key);
  }
  return null;
}

export function validateListing(data: unknown, template: Template, publish: boolean): Record<string,string> {
  const errors: Record<string,string> = {};
  if (!record(data)) return { form: 'Dữ liệu tin đăng không hợp lệ.' };
  const allowed = ['title','description','condition','priceMode','price','salePrice','negotiable','location','contact','values','images','videos','videoLinks'];
  if (Object.keys(data).some(key=>!allowed.includes(key))) errors.form = 'Tin đăng chứa thuộc tính không được phép.';
  const text = (key: string, value: unknown, required: boolean, max: number, label: string) => {
    if (blank(value)) { if (publish && required) errors[key] = 'Vui lòng nhập ' + label + '.'; }
    else if (typeof value!=='string' || value.trim().length===0 || value.length>max) errors[key] = label + ' không hợp lệ hoặc quá dài.';
  };
  text('title',data.title,true,200,'tiêu đề tin đăng');
  text('description',data.description,true,10000,'mô tả');
  // Chuyên mục không có khái niệm "mới/cũ" (config.condition='none') thì không bắt chọn tình trạng.
  if (template.config.condition==='none' ? !blank(data.condition) && !conditions.includes(data.condition as string) : (publish || !blank(data.condition)) && !conditions.includes(data.condition as string)) errors.condition='Vui lòng chọn tình trạng.';
  if ((publish || !blank(data.priceMode)) && !template.config.priceModes.includes(data.priceMode as string)) errors.priceMode='Vui lòng chọn cách tính giá hợp lệ.';
  if ((!['CONTACT','FREE'].includes(data.priceMode as string) && publish) || !blank(data.price)) {
    if (typeof data.price!=='string' || !/^\d{1,13}$/.test(data.price) || BigInt(data.price)>9999999999999n) errors.price='Giá bán không hợp lệ (số nguyên VND, tối đa 13 chữ số).';
    else if (!['CONTACT','FREE'].includes(data.priceMode as string)) {
      const min = template.config.minPrice ?? DEFAULT_MIN_PRICE, max = template.config.maxPrice ?? MAX_PRICE, amount = Number(data.price);
      if (publish && amount<min) errors.price='Giá tối thiểu của chuyên mục này là '+min.toLocaleString('vi-VN')+' đ.';
      else if (amount>max) errors.price='Giá tối đa của chuyên mục này là '+max.toLocaleString('vi-VN')+' đ.';
    }
  }
  // Giá giảm (tuỳ chọn): số nguyên VND, phải nhỏ hơn giá bán; không áp dụng cho "Liên hệ" / "Cho tặng".
  if (!blank(data.salePrice)) {
    if (['CONTACT','FREE'].includes(data.priceMode as string)) errors.salePrice='Giá giảm chỉ áp dụng khi có giá bán.';
    else if (typeof data.salePrice!=='string' || !/^\d{1,13}$/.test(data.salePrice)) errors.salePrice='Giá giảm không hợp lệ (số nguyên VND).';
    else if (typeof data.price!=='string' || !/^\d{1,13}$/.test(data.price) || BigInt(data.salePrice)>=BigInt(data.price)) errors.salePrice='Giá giảm phải nhỏ hơn giá bán.';
    else if (BigInt(data.salePrice)<=0n) errors.salePrice='Giá giảm phải lớn hơn 0.';
  }
  if (data.negotiable!==undefined && typeof data.negotiable!=='boolean') errors.negotiable='Lựa chọn thương lượng không hợp lệ.';
  const location = data.location;
  if (!record(location)) { if (publish || location!==undefined) errors.location='Vui lòng nhập vị trí.'; }
  else {
    if (Object.keys(location).some(key=>!['province','district','ward','address','hideExact','latitude','longitude'].includes(key))) errors.location='Vị trí không hợp lệ.';
    for (const [key,label] of [['province','tỉnh/thành'],['district','quận/huyện'],['ward','phường/xã'],['address','địa chỉ']]) text('location.'+key,location[key],key==='province'||key==='ward',key==='address'?300:100,label);
    if (location.hideExact!==undefined && typeof location.hideExact!=='boolean') errors.location='Lựa chọn riêng tư không hợp lệ.';
    for (const [key,limit] of [['latitude',90],['longitude',180]] as const) if (location[key]!==undefined && (typeof location[key]!=='number' || !Number.isFinite(location[key]) || Math.abs(location[key])>limit)) errors.location='Tọa độ không hợp lệ.';
    if ((location.latitude!==undefined)!==(location.longitude!==undefined)) errors.location='Cần đủ vĩ độ và kinh độ.';
  }
  const contact = data.contact;
  if (!record(contact)) { if (publish || contact!==undefined) errors.contact='Vui lòng nhập thông tin liên hệ.'; }
  else {
    if (Object.keys(contact).some(key=>!['name','phone','email'].includes(key))) errors.contact='Thông tin liên hệ không hợp lệ.';
    text('contact.name',contact.name,true,120,'họ tên người bán');
    if ((publish || !blank(contact.phone)) && (typeof contact.phone!=='string' || !/^(0|\+84)[0-9]{9}$/.test(contact.phone))) errors['contact.phone']='Số điện thoại không hợp lệ.';
    if (!blank(contact.email) && (typeof contact.email!=='string' || contact.email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email))) errors['contact.email']='Email không hợp lệ.';
  }
  for (const [key,max] of [['images',20],['videos',3]] as const) {
    const items = data[key];
    if (items!==undefined && (!Array.isArray(items) || items.length>max || items.some(id=>!uuid(id)) || new Set(items).size!==items.length)) errors[key]='Danh sách tệp không hợp lệ.';
    if (publish && key==='images' && (!Array.isArray(items)||!items.length)) errors.images='Vui lòng thêm ít nhất 1 hình ảnh.';
  }
  const links = data.videoLinks;
  if (links!==undefined && (!Array.isArray(links) || links.length>3 || links.some(link=>!videoEmbed(link)) || new Set(links.map(link=>videoEmbed(link)?.url)).size!==links.length)) errors.videoLinks='Link video không hợp lệ hoặc trùng nhau (hỗ trợ YouTube, TikTok, Facebook, Vimeo; tối đa 3 link).';
  const values = data.values ?? {};
  if (!record(values)) return {...errors,values:'Thông tin sản phẩm không hợp lệ.'};
  for (const key of Object.keys(values)) if (!template.fields.some(field=>field.key===key)) errors['values.'+key]='Trường không có trong biểu mẫu.';
  for (const field of template.fields) {
    if (!visible(field,values,template.fields)) continue;
    const value = values[field.key], key='values.'+field.key;
    if (blank(value)) { if (publish && field.required) errors[key]='Vui lòng nhập '+field.label+'.'; continue; }
    const options = field.options.map(option=>option.value);
    let valid = true;
    switch (field.type) {
      case 'boolean': case 'checkbox': valid=typeof value==='boolean'; break;
      case 'select': case 'radio': valid=typeof value==='string' && options.includes(value); break;
      case 'multi-select': valid=Array.isArray(value) && value.length<=100 && new Set(value).size===value.length && value.every(item=>options.includes(item)); break;
      case 'number': case 'year': case 'range': {
        valid=typeof value==='number' && Number.isFinite(value) && Math.abs(value)<=1e13;
        if (valid && field.type==='year') valid=Number.isInteger(value) && Number(value)>=1800 && Number(value)<=new Date().getFullYear()+1;
        if (valid && field.config.integer) valid=Number.isInteger(value);
        if (valid && field.config.min!==undefined) valid=Number(value)>=field.config.min;
        if (valid && field.config.max!==undefined) valid=Number(value)<=field.config.max;
        break;
      }
      case 'currency':
        valid=typeof value==='string' && /^\d{1,13}$/.test(value);
        if(valid && field.config.min!==undefined) valid=Number(value)>=field.config.min;
        if(valid && field.config.max!==undefined) valid=Number(value)<=field.config.max;
        break;
      case 'date': valid=typeof value==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value; break;
      case 'image': case 'video': valid=typeof value==='string' && Array.isArray(data[field.type==='image'?'images':'videos']) && (data[field.type==='image'?'images':'videos'] as string[]).includes(value); break;
      default: valid=typeof value==='string' && value.length<=(field.config.maxLength??2000) && value.length>=(field.config.minLength??0);
    }
    if (!valid) errors[key]=field.label+' không hợp lệ.';
  }
  return errors;
}

export function publicData(data: ListingData, template: Template): ListingData {
  const clean = structuredClone(data);
  if (clean.contact) {
    delete clean.contact.email;
    delete clean.contact.phone;
  }
  if (clean.location && clean.location.hideExact!==false) { delete clean.location.address; delete clean.location.latitude; delete clean.location.longitude; }
  clean.values = Object.fromEntries(template.fields.filter(field=>visible(field,data.values??{},template.fields)).map(field=>[field.key,data.values?.[field.key]]).filter(([,value])=>value!==undefined));
  return clean;
}

/** Link video nhúng (không tốn dung lượng lưu trữ): chỉ nhận YouTube, TikTok, Facebook, Vimeo; trả về địa chỉ nhúng an toàn do hệ thống dựng, không dùng nguyên link người dùng nhập. */
export type VideoEmbed = { provider: 'youtube' | 'tiktok' | 'facebook' | 'vimeo'; url: string; embedUrl: string; thumb: string | null };
export function videoEmbed(raw: unknown): VideoEmbed | null {
  if (typeof raw !== 'string' || raw.length > 300) return null;
  let u: URL;
  try { u = new URL(raw.trim()); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  const host = u.hostname.toLowerCase().replace(/^(www\.|m\.)/, '');
  const parts = u.pathname.split('/').filter(Boolean);
  const yt = (id: string | undefined | null) => id && /^[\w-]{11}$/.test(id) ? { provider: 'youtube' as const, url: 'https://www.youtube.com/watch?v=' + id, embedUrl: 'https://www.youtube-nocookie.com/embed/' + id, thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' } : null;
  if (host === 'youtu.be') return yt(parts[0]);
  if (host === 'youtube.com' || host === 'music.youtube.com') {
    if (parts[0] === 'watch') return yt(u.searchParams.get('v'));
    if (['shorts', 'embed', 'live'].includes(parts[0])) return yt(parts[1]);
    return null;
  }
  if (host === 'tiktok.com') {
    const i = parts.indexOf('video');
    const id = i >= 0 ? parts[i + 1] : undefined;
    return id && /^\d{8,25}$/.test(id) ? { provider: 'tiktok', url: 'https://www.tiktok.com/@' + (parts[0]?.startsWith('@') ? parts[0].slice(1) : '_') + '/video/' + id, embedUrl: 'https://www.tiktok.com/embed/v2/' + id, thumb: null } : null;
  }
  if (host === 'fb.watch' && parts[0]) {
    const url = 'https://fb.watch/' + encodeURIComponent(parts[0]) + '/';
    return { provider: 'facebook', url, embedUrl: 'https://www.facebook.com/plugins/video.php?show_text=false&href=' + encodeURIComponent(url), thumb: null };
  }
  if (host === 'facebook.com' || host === 'fb.com') {
    if (!(parts.includes('videos') || parts.includes('reel') || parts[0] === 'watch' || (parts[0] === 'share' && ['v', 'r'].includes(parts[1])))) return null;
    const url = 'https://www.facebook.com' + u.pathname + (parts[0] === 'watch' && u.searchParams.get('v') ? '?v=' + encodeURIComponent(u.searchParams.get('v')!) : '');
    return { provider: 'facebook', url, embedUrl: 'https://www.facebook.com/plugins/video.php?show_text=false&href=' + encodeURIComponent(url), thumb: null };
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = parts.find(p => /^\d{6,12}$/.test(p));
    return id ? { provider: 'vimeo', url: 'https://vimeo.com/' + id, embedUrl: 'https://player.vimeo.com/video/' + id, thumb: null } : null;
  }
  return null;
}
