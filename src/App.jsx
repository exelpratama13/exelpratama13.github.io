import DataImage from "./data";
import {listTools, listProyek, dataResume} from "./data";

function App() {
  return (
    <>
    <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
      <div className="animate__animated animate__fadeInUp animate__delay-3s">
        <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" loading="lazy" />
          <q>Code yang indah lahir dari promting yang baik!😂😂😂</q>
        </div>
        <h1 className="text-5xl/tight font-bold mb-6">Hi😁 Saya Exel Pratama</h1>
        <p className="text-base/loose mb-6 opacity-50"> Saya seorang mahasiswa Teknologi Rekayasa Perangkat Lunak yang memiliki passion dalam mengembangkan solusi digital. Mahir dalam pengembangan web dan manajemen basis data, serta memiliki pengalaman berharga dalam program pertukaran pelajar yang mengasah kemampuan beradaptasi dan berkolaborasi.</p>
        <div className="flex items-center sm:gap-4 gap-2">
          <a href="https://drive.google.com/drive/folders/1c_BqHzSW68IW5_TDcm2JxCob1OS8MhLo?usp=sharing" className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600">
            Download CV <i className="ri-download-line ri-lg"></i>
          </a>
          <a href="#proyek" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600">
            Lihat Proyek <i className="ri-arrow-down-line"></i>
          </a>
        </div>
      </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="rounded-4xl w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s" loading="lazy" />
    </div>



    {/* tentang */} 
    <div className="tentang mt-32 py-10" id="tentang">
      <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg" data-aos="fade-up" data-aos-duration="1000">
        <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy" />
        <p className="text-base/loose mb-10">
          Hi, perkenalkan saya Exel Pratama, seorang Full Stack Web Developer dan Designer untuk UI/UX Design maupun Product Digital, Saya percaya bahwa desain dan fungsionalitas harus berjalan beriringan, sehingga setiap proyek yang saya kembangkan tidak hanya terlihat menarik tetapi juga memberikan pengalaman pengguna yang optimal.
        </p>
        <div className="flex items-center justify-between">
          <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden" loading="lazy" />
          <div className="flex items-center gap-6">
            {/* <div>
              <h1 className="text-4xl mb-1">3
                <span className="text-violet-500">+</span>
              </h1>
              <p>Proyek Selesai</p>
            </div> */}
            <div>
              <h1 className="text-4xl mb-1">3
                <span className="text-violet-500">+</span>
              </h1>
              <p>Proyek Selesai</p>
            </div>
          </div>
        </div>
      </div>

      <div className="tools mt-32">
        <h1 className="text-4xl/snug font-bold md-4" data-aos="fade-up" data-aos-duration="1000">Tools yang dipakai</h1>
        <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Berikut ini beberapa tools yang pernah saya pakai untuk pengembangan Website ataupun Design.</p>
        <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listTools.map(tool =>(
            <div className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" key={tool.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} >
              <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hpver:bg-zinc-900" loading="lazy" />
              <div>
                <h4 className="font-bold">{tool.nama}</h4>
                <p className="opacity-50">{tool.ket}</p>
              </div>
            </div>
          ))}
          
        </div>
      </div>
    </div>
    {/* tentang */}

{/* resume */}
      <div className="resume mt-32 py-10" id="resume">
        <h1 className="text-4xl/snug font-bold md-4 text-center" data-aos="fade-up" data-aos-duration="1000">Resume</h1>
        <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full mx-auto text-base/loose text-center opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
          Beberapa poin penting mengenai riwayat pendidikan dan pengalaman yang saya miliki.
        </p>

        <div className="resume-content mt-14 grid lg:grid-cols-2 grid-cols-1 gap-8">
            <div className="bg-zinc-800 p-6 rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
                <h2 className="text-3xl font-bold mb-6">Riwayat Pendidikan</h2>
                <div className="relative border-l-2 border-violet-500 ml-2 pl-6">
                    {dataResume.pendidikan.map(item => (
                        <div key={item.id} className="relative mb-8">
                            <div className="absolute w-4 h-4 bg-violet-500 rounded-full -left-[30px] top-1"></div>
                            <h3 className="text-md font-bold text-violet-400 mb-1">{item.tahun}</h3>
                            <h4 className="text-xl font-semibold mb-1">{item.institusi}</h4>
                            <p className="text-sm opacity-70">{item.jurusan}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-zinc-800 p-6 rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="700">
                <h2 className="text-3xl font-bold mb-6">Pengalaman</h2>
                <div className="relative border-l-2 border-violet-500 ml-2 pl-6">
                    {dataResume.pengalaman.map(item => (
                        <div key={item.id} className="relative mb-8">
                            <div className="absolute w-4 h-4 bg-violet-500 rounded-full -left-[30px] top-1"></div>
                            <h3 className="text-md font-bold text-violet-400 mb-1">{item.tahun}</h3>
                            <h4 className="text-xl font-semibold mb-1">{item.jabatan}</h4>
                            <p className="text-sm opacity-70">{item.deskripsi}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
      {/* resume */}

    {/* proyek */}
    <div className="proyek mt-32 py-10" id="proyek">
      <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000">Proyek</h1>
      <p className="text-center text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Berikut ini beberapa proyek yang pernah saya kerjakan.</p>
      <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {listProyek.map(proyek =>(
          <div key={proyek.id} className="p-4 bg-zinc-800 rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={proyek.dad}>
            <img src={proyek.gambar} alt="Proyek Image" loading="lazy" />
            <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
            <p className="text-base/loose mb-4">{proyek.desk}</p>
            <div className="flex flex-wrap gap-2">
              {proyek.tools.map((tool, index) =>(
                <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold" key={index}>{tool}</p>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a href={proyek.link} className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600">Lihat Website</a>
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* proyek */}

    {/* kontak */}
    <div className="kontak mt-32 sm:p-10 p-0" id="kontak">
      <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000">Kontak</h1>
      <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Mari terhubung dengan saya</p>
      <form action="https://formsubmit.co/exelpratama13@gmail.com" method="POST" className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md" autoComplete="off" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Nama Lengkap</label>
            <input type="text" name="nama" placeholder="Masukkan Nama Anda" className="border border-zinc-500 p-2 rounded-md" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Email</label>
            <input type="email" name="email" placeholder="Masukkan Email Anda" className="border border-zinc-500 p-2 rounded-md" required />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="pesan" className="font-semibold">Pesan</label>
            <textarea name="pesan" id="pesan" cols="45" rows="7" placeholder="Pesan..." className="border border-zinc-500 p-2 rounded-md" required ></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer border border-zinc-600 hover:bg-violet-600">Kirim Pesan</button>
          </div>
        </div>
      </form>
    </div>
    {/* kontak */}
    </>
  )
}

export default App
