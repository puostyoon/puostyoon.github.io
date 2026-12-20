// The asterisk after an author's name denotes equal contribution.
const publications = [
  {
    id: 'pi',
    topic: 'meta imaging',
    title: 'Learned π Metalens for Wide-Field-of-View Near-Infrared Imaging',
    authors: ['Eunsue Choi*', 'Gyeongtae Kim*', 'Eunji Lee*', 'Seungwoo Yoon', 'Youngmo Jeong', 'Woohyeok Kim', 'Minseok Choi', 'Sunghyun Cho', 'Junsuk Rho', 'Seung-Hwan Baek'],
    venue: 'SIGGRAPH Asia · ACM TOG',
    year: 2026,
    summary: 'Modeling how each nanopillar responds to oblique light lets a metalens with only π phase coverage capture sharp near-infrared images across 100°.',
    links: {
      Paper: 'https://doi.org/10.1145/3842569',
      Project: 'https://eschoi.com/learned-pi-lens/',
      Code: 'https://github.com/ches00/learned-pi-lens'
    },
    alt: 'A hand holds a tiny metalens beside a scanning electron micrograph of its nanopillars.'
  },
  {
    id: 'bilayer',
    topic: 'meta',
    title: 'Wide-Field-of-View RGB-Achromatic Bilayer Metalens for Compact Imaging Systems',
    authors: ['Eunji Lee*', 'Hyeonsu Heo*', 'Seong-Won Moon*', 'Seungwoo Yoon', 'Dongkyo Oh', 'Seung-Hwan Baek', 'Junsuk Rho'],
    venue: 'Advanced Optical Materials',
    year: 2026,
    summary: 'Two stacked metasurfaces bring red, green and blue light to a common focus while reducing off-axis aberrations across a 30° field of view.',
    links: {
      Paper: 'https://doi.org/10.1002/adom.72066'
    },
    alt: 'A bilayer metalens images colorful mushrooms alongside ray diagrams of coma and chromatic aberration in a single lens.'
  },
  {
    id: 'deoccluding',
    topic: 'meta imaging',
    title: 'De-occluding Broadband Metalens',
    authors: ['Seungwoo Yoon*', 'Dohyun Kang*', 'Eunsue Choi', 'Sohyun Lee', 'Seoyeon Kim', 'Minho Choi', 'Hyeonsu Heo', 'Dong-Ha Shin', 'Suha Kwak', 'Arka Majumdar', 'Junsuk Rho', 'Seung-Hwan Baek'],
    venue: 'Nature Communications',
    year: 2026,
    summary: 'Our model of depth–wavelength symmetry guides the design of a metalens and spectral filter that suppress nearby obstructions in a single broadband exposure.',
    links: {
      Paper: 'https://www.nature.com/articles/s41467-026-76606-0',
      Project: 'https://puostyoon.github.io/de-occluding-broadband-metalens-project-page/',
      Code: 'https://github.com/puostyoon/de-occluding-broadband-metalens-public',
      Dataset: 'https://drive.google.com/drive/folders/1siNWBBHfKFFi4170p5rpSbTFk9WyrfSp?usp=sharing'
    },
    alt: 'A metalens and multiband filter suppress dark spots obscuring a distant pickup truck.'
  },
  {
    id: 'tunable',
    topic: 'meta',
    title: 'Actively Tunable Metalens with Varying Fields of View',
    authors: ['Hyeonsu Heo*', 'Minho Choi*', 'Hyunjung Kang*', 'Kwang-Suk Oh*', 'Seungwoo Yoon', 'Young-Ki Kim', 'Seung-Hwan Baek', 'Arka Majumdar', 'Junsuk Rho'],
    venue: 'Nano Letters',
    year: 2026,
    summary: 'Liquid crystals control a polarization-multiplexed metalens to switch between wide and narrow views or scan across three viewing directions without moving parts.',
    links: {
      Paper: 'https://doi.org/10.1021/acs.nanolett.6c00702'
    },
    alt: 'Two optical layouts illustrate field-of-view switching and scanning with liquid crystals and metasurfaces.'
  },
  {
    id: 'pado',
    topic: 'software',
    title: 'PADO: PyTorch Automatic Differentiable Optics',
    authors: ['Seung-Hwan Baek', 'Dong-Ha Shin', 'Yujin Jeon', 'Seungwoo Yoon', 'Eunsue Choi', 'Gawoon Ban', 'Hyunmo Kang'],
    venue: 'Python library',
    year: 2025,
    summary: 'PADO lets researchers simulate diffraction and polarization at multiple wavelengths and use PyTorch gradients to optimize optical systems.',
    links: {
      Project: 'https://shwbaek.github.io/pado/',
      Code: 'https://github.com/shwbaek/pado'
    },
    alt: 'The PADO logo depicts clouds above rows of ocean waves.'
  },
  {
    id: 'ddsl',
    topic: 'imaging',
    title: 'Dense Dispersed Structured Light for Hyperspectral 3D Imaging of Dynamic Scenes',
    authors: ['Suhyun Shin', 'Seungwoo Yoon', 'Ryota Maeda', 'Seung-Hwan Baek'],
    venue: 'CVPR',
    year: 2025,
    summary: 'A diffraction grating disperses projected patterns so that two RGB cameras can recover both depth and spectra in moving scenes at 6.6 frames per second.',
    links: {
      Paper: 'https://openaccess.thecvf.com/content/CVPR2025/papers/Shin_Dense_Dispersed_Structured_Light_for_Hyperspectral_3D_Imaging_of_Dynamic_CVPR_2025_paper.pdf',
      Project: 'https://shshin1210.github.io/DDSL/',
      Code: 'https://github.com/shshin1210/DDSL'
    },
    alt: 'A projector illuminates a moving bouquet with spectrally dispersed patterns.'
  },
  {
    id: 'mobile',
    topic: 'imaging',
    title: 'Differentiable Mobile Display Photometric Stereo',
    authors: ['Gawoon Ban*', 'Hyeongjun Kim*', 'Seokjun Choi', 'Seungwoo Yoon', 'Seung-Hwan Baek'],
    venue: 'arXiv',
    year: 2025,
    summary: 'A smartphone displays learned patterns and records HDR images with its front camera to reconstruct surface normals under ambient light.',
    links: {
      Paper: 'https://arxiv.org/abs/2502.05055',
      Project: 'https://gawoon-ban.github.io/',
      Code: 'https://github.com/Gawoon-Ban/DMDPS',
      Dataset: 'https://github.com/Gawoon-Ban/DMDPS-dataset'
    },
    alt: 'A phone lights a leaf with different color patterns to reconstruct its surface normal map.'
  },
  {
    id: 'ddps',
    topic: 'imaging',
    title: 'Differentiable Display Photometric Stereo',
    authors: ['Seokjun Choi', 'Seungwoo Yoon', 'Giljoo Nam', 'Seungyong Lee', 'Seung-Hwan Baek'],
    venue: 'CVPR',
    year: 2024,
    summary: 'We learn which patterns a monitor should display to help a polarization camera measure surface normals more accurately.',
    links: {
      Paper: 'https://openaccess.thecvf.com/content/CVPR2024/papers/Choi_Differentiable_Display_Photometric_Stereo_CVPR_2024_paper.pdf',
      Project: 'https://michaelcsj.github.io/DDPS/',
      Video: 'https://www.youtube.com/watch?v=kPPalgkBSww'
    },
    alt: 'A curved monitor displays a multicolored pattern to illuminate a sculpted bust and flowers.'
  }
];
