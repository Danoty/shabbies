const fs=require('node:fs')
const base=new URL(process.argv[2])
if(base.protocol!=='https:'||base.search||base.hash)throw Error('Use a public HTTPS website address')
if(!base.pathname.endsWith('/'))base.pathname+='/'
const pages=fs.readdirSync('.').filter(p=>p.endsWith('.html')&&p!=='profile.html')
const links=pages.map(p=>{
const address=new URL(p==='index.html'?'':p,base).href
const h=fs.readFileSync(p,'utf8').replace(/<link rel="canonical"[^>]*>/g,'').replace(/<title>/,'<link rel="canonical" href="'+address+'"><title>').replace(/property="og:image" content="[^"]*images\//,'property="og:image" content="'+base.href+'images/')
fs.writeFileSync(p,h)
return '<url><loc>'+address+'</loc></url>'
})
fs.writeFileSync('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+links.join('\n')+'</urlset>')
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base.href+'sitemap.xml\n')
